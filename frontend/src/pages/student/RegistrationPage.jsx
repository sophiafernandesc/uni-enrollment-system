import { useEffect, useMemo, useState } from 'react'
import { api } from '../../api/client.js'
import { EmptyState } from '../../components/EmptyState.jsx'
import { Notice } from '../../components/Notice.jsx'
import { SeatMeter } from '../../components/SeatMeter.jsx'
import { ENROLLMENT_STATUS, PRICE_PER_CREDIT, formatDate, formatMoney, periodState } from '../../utils/format.js'

const MAX_PRIMARY = 4
const MAX_ALTERNATE = 2

/** UC02–UC05: browse the catalog, choose 4 first choices + 2 alternates, confirm and cancel. */
export function RegistrationPage() {
  const [semester, setSemester] = useState(null)
  const [offerings, setOfferings] = useState([])
  const [registration, setRegistration] = useState(null)
  const [draft, setDraft] = useState({ primary: [], alternate: [] })
  const [loadError, setLoadError] = useState(null)
  const [loaded, setLoaded] = useState(false)
  const [message, setMessage] = useState(null)
  const [busy, setBusy] = useState(false)
  const [pendingRemoval, setPendingRemoval] = useState(null)

  useEffect(() => {
    Promise.all([api('/student/semester'), api('/student/offerings'), api('/student/registration')])
      .then(([current, catalog, mine]) => {
        setSemester(current)
        setOfferings(catalog)
        setRegistration(mine)
      })
      .catch((error) => setLoadError(error.message))
      .finally(() => setLoaded(true))
  }, [])

  const byId = useMemo(() => new Map(offerings.map((o) => [o.id, o])), [offerings])

  // Saved choices once the student has registered; the local draft before that.
  const { primary, alternate } = useMemo(() => {
    if (!registration) return draft
    const active = registration.enrollments.filter((e) => e.status === 'ACTIVE')
    const ids = (type) => active.filter((e) => e.type === type).sort((a, b) => a.priority - b.priority).map((e) => e.offeringId)
    return { primary: ids('PRIMARY'), alternate: ids('ALTERNATE') }
  }, [registration, draft])

  if (!loaded) return <p className="muted">Loading PalmNet…</p>
  if (loadError) {
    return (
      <section className="panel">
        <h2>Registration</h2>
        <EmptyState title="Registration is not available yet">{loadError}</EmptyState>
      </section>
    )
  }

  const period = periodState(semester.registrationPeriod)
  const isOpen = period.kind === 'open'
  const roleOf = (id) => (primary.includes(id) ? 'PRIMARY' : alternate.includes(id) ? 'ALTERNATE' : null)
  const credits = primary.reduce((sum, id) => sum + (byId.get(id)?.credits ?? 0), 0)
  const atRisk = [...primary, ...alternate].map((id) => byId.get(id)).filter((o) => o && o.status === 'OPEN' && o.enrolledCount < o.minStudents)

  async function run(action, success) {
    setBusy(true)
    setMessage(null)
    try {
      const updated = await action()
      setRegistration(updated)
      setOfferings(await api('/student/offerings'))
      setMessage({ kind: 'info', text: success })
      return true
    } catch (error) {
      setMessage({ kind: 'error', text: error.message })
      return false
    } finally {
      setBusy(false)
      setPendingRemoval(null)
    }
  }

  function add(offering, type) {
    if (!registration) {
      const key = type === 'PRIMARY' ? 'primary' : 'alternate'
      setDraft((d) => ({ ...d, [key]: [...d[key], offering.id] }))
      setMessage(null)
      return
    }
    run(
      () => api('/student/registration/enrollments', { method: 'POST', body: { offeringId: offering.id, type } }),
      `${offering.courseCode} added as ${type === 'PRIMARY' ? 'a first choice' : 'an alternate'}.`,
    )
  }

  function remove(offering) {
    if (!registration) {
      setDraft((d) => ({ primary: d.primary.filter((x) => x !== offering.id), alternate: d.alternate.filter((x) => x !== offering.id) }))
      return
    }
    if (pendingRemoval !== offering.id) {
      setPendingRemoval(offering.id)
      return
    }
    run(
      () => api(`/student/registration/enrollments/${offering.id}`, { method: 'DELETE' }),
      `${offering.courseCode} removed. Your seat went back to the pool.`,
    )
  }

  async function confirm() {
    const confirmed = await run(
      () => api('/student/registration', { method: 'POST', body: { primaryOfferingIds: primary, alternateOfferingIds: alternate } }),
      'Registration confirmed. The Billing Office was notified about your first-choice courses.',
    )
    if (confirmed) setDraft({ primary: [], alternate: [] })
  }

  /** After registration closes, what happened to the student's choice for this course. */
  function finalStatus(offeringId) {
    const enrollments = registration?.enrollments.filter((e) => e.offeringId === offeringId) ?? []
    const latest = enrollments.find((e) => e.status === 'ACTIVE') ?? enrollments.at(-1)
    if (!latest) return null
    if (latest.status === 'ACTIVE' && latest.type === 'ALTERNATE') return { kind: 'alt', label: 'Alternate' }
    return ENROLLMENT_STATUS[latest.status]
  }

  function actions(offering) {
    const role = roleOf(offering.id)
    if (!isOpen) {
      const status = finalStatus(offering.id)
      return status && <span className={`pill ${status.kind}`}>{status.label}</span>
    }
    if (role) {
      const confirming = pendingRemoval === offering.id
      return (
        <>
          <span className={`pill ${role === 'PRIMARY' ? 'ok' : 'alt'}`}>{role === 'PRIMARY' ? 'First choice' : 'Alternate'}</span>
          <button className={`btn sm ${confirming ? '' : 'plain'}`} type="button" disabled={busy} onClick={() => remove(offering)}>
            {confirming ? 'Confirm removal' : 'Remove'}
          </button>
          {confirming && <button className="link-btn" type="button" onClick={() => setPendingRemoval(null)}>Keep</button>}
        </>
      )
    }
    const full = offering.enrolledCount >= offering.maxStudents
    return (
      <>
        <button className="btn teal sm" type="button" disabled={busy || full || primary.length >= MAX_PRIMARY} onClick={() => add(offering, 'PRIMARY')}>
          + First choice
        </button>
        <button className="btn plain sm" type="button" disabled={busy || full || alternate.length >= MAX_ALTERNATE} onClick={() => add(offering, 'ALTERNATE')}>
          + Alternate
        </button>
      </>
    )
  }

  return (
    <>
      <div className="page-title">
        <h1>{semester.name} Registration</h1>
        <p>Choose {MAX_PRIMARY} first-choice courses and up to {MAX_ALTERNATE} alternates. An alternate replaces a first choice that is cancelled for having fewer than 3 students.</p>
      </div>

      <div className={`period ${isOpen ? '' : 'closed'}`}>
        <span>
          <b>{isOpen ? `${semester.name} registration is open` : `${semester.name} registration`}</b>
          {semester.registrationPeriod && ` · ${formatDate(semester.registrationPeriod.start)} – ${formatDate(semester.registrationPeriod.end)}`}
        </span>
        <span className={`pill ${isOpen ? 'open' : 'off'}`}>{period.label}</span>
      </div>

      <div className="split">
        <section className="panel">
          <h2>Course catalog · {semester.name}</h2>
          <div className="panel-body flush">
            {offerings.length === 0 && (
              <EmptyState title="No courses yet">The Registrar's Office has not published the {semester.name} curriculum. Deco is waiting too.</EmptyState>
            )}
            {offerings.map((offering) => (
              <div key={offering.id} className={`crow ${roleOf(offering.id) ? 'sel' : ''}`}>
                <div className="t">
                  <b><span className="code">{offering.courseCode}</span> {offering.courseName}</b>
                  <span>{offering.credits} credits · {offering.professorName} · {offering.schedule}</span>
                </div>
                <SeatMeter offering={offering} />
                <div className="acts">{actions(offering)}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="panel">
          <h2 className="navy">Your selection</h2>
          <div className="panel-body">
            <div className="count"><span>First choice</span><b>{primary.length} / {MAX_PRIMARY}</b></div>
            <Slots ids={primary} max={MAX_PRIMARY} byId={byId} empty="Empty" />
            <div className="count"><span>Alternates</span><b>{alternate.length} / {MAX_ALTERNATE}</b></div>
            <Slots ids={alternate} max={MAX_ALTERNATE} byId={byId} empty="Optional alternate" alternate />
            <div className="bill">
              <div><span>First-choice credits</span><span>{credits}</span></div>
              <div className="tot"><span>Estimated tuition</span><span>{formatMoney(credits * PRICE_PER_CREDIT)}</span></div>
              <small>{formatMoney(PRICE_PER_CREDIT)} per credit. Alternates are billed only if they replace a cancelled course.</small>
            </div>

            {!registration && isOpen && (
              <button className="btn lg" type="button" disabled={busy || primary.length !== MAX_PRIMARY} onClick={confirm}>
                {busy ? 'Confirming…' : 'Confirm registration'}
              </button>
            )}
            {!registration && isOpen && primary.length < MAX_PRIMARY && (
              <div className="notice warn">Choose {MAX_PRIMARY - primary.length} more first-choice course{MAX_PRIMARY - primary.length === 1 ? '' : 's'} to confirm.</div>
            )}
            {registration && (
              <div className="notice">
                <b>Registration confirmed</b> on {formatDate(registration.confirmedAt)}. The Billing Office is updated whenever your first choices change.
              </div>
            )}
            {registration && isOpen && primary.length < MAX_PRIMARY && (
              <div className="notice warn">You have {primary.length} first-choice courses. Add {MAX_PRIMARY - primary.length} more before {formatDate(semester.registrationPeriod.end)}.</div>
            )}
            {isOpen && atRisk.length > 0 && (
              <div className="notice warn">
                <b>{atRisk.map((o) => o.courseCode).join(', ')}</b> {atRisk.length === 1 ? 'has' : 'have'} fewer than 3 students. A course that still has fewer than 3 when registration closes is cancelled.
              </div>
            )}
            {!registration && !isOpen && <div className="notice warn">Registration is closed. Contact the Registrar's Office if you need help.</div>}
            <Notice message={message} />
          </div>
        </section>
      </div>
    </>
  )
}

function Slots({ ids, max, byId, empty, alternate = false }) {
  return (
    <div className="slots">
      {Array.from({ length: max }, (_, i) => {
        const offering = byId.get(ids[i])
        return offering ? (
          <div key={offering.id} className={`slot filled ${alternate ? 'alt' : ''}`}>
            <span className="n">{i + 1}</span>
            <span><b>{offering.courseCode}</b> {offering.courseName}<small>{offering.credits} credits · {offering.schedule}</small></span>
          </div>
        ) : (
          <div key={`empty-${i}`} className="slot"><span className="n">{i + 1}</span><span>{empty}</span></div>
        )
      })}
    </div>
  )
}
