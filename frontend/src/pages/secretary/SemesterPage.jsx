import { useEffect, useState } from 'react'
import { api } from '../../api/client.js'
import { EmptyState } from '../../components/EmptyState.jsx'
import { Notice } from '../../components/Notice.jsx'
import { SeatMeter } from '../../components/SeatMeter.jsx'
import { formatDate, periodState, toInputValue } from '../../utils/format.js'

const EMPTY_OFFERING = { courseId: '', professorId: '', schedule: '' }

/** UC07, UC12, UC13: semesters, their curriculum and registration period. */
export function SemesterPage() {
  const [semesters, setSemesters] = useState(null)
  const [selectedId, setSelectedId] = useState(null)
  const [offerings, setOfferings] = useState([])
  const [courses, setCourses] = useState([])
  const [professors, setProfessors] = useState([])
  const [message, setMessage] = useState(null)
  const [busy, setBusy] = useState(false)
  const [newName, setNewName] = useState('')
  const [offering, setOffering] = useState(EMPTY_OFFERING)
  /** Offering loaded into the form, or null when the form adds a new one. */
  const [editingId, setEditingId] = useState(null)
  const [pendingRemoval, setPendingRemoval] = useState(null)
  const [confirmingClose, setConfirmingClose] = useState(false)

  const semester = semesters?.find((s) => s.id === selectedId)

  async function loadSemesters(keepId) {
    const list = await api('/secretary/semesters')
    setSemesters(list)
    setSelectedId(keepId ?? list[0]?.id ?? null)
  }

  useEffect(() => {
    Promise.all([api('/secretary/semesters'), api('/secretary/courses'), api('/secretary/people?role=PROFESSOR')])
      .then(([list, courseList, professorList]) => {
        setSemesters(list)
        setSelectedId(list[0]?.id ?? null)
        setCourses(courseList)
        setProfessors(professorList)
      })
      .catch((error) => setMessage({ kind: 'error', text: error.message }))
  }, [])

  useEffect(() => {
    if (!selectedId) return
    api(`/secretary/semesters/${selectedId}/offerings`)
      .then(setOfferings)
      .catch((error) => setMessage({ kind: 'error', text: error.message }))
  }, [selectedId])

  function selectSemester(id) {
    setSelectedId(id)
    setConfirmingClose(false)
    setMessage(null)
    clearOfferingForm()
  }

  function clearOfferingForm() {
    setOffering(EMPTY_OFFERING)
    setEditingId(null)
    setPendingRemoval(null)
  }

  function editOffering(o) {
    setOffering({ courseId: o.courseId, professorId: o.professorId, schedule: o.schedule })
    setEditingId(o.id)
    setPendingRemoval(null)
    setMessage(null)
    document.getElementById('offering-course')?.focus()
  }

  async function run(action, success) {
    setBusy(true)
    setMessage(null)
    try {
      await action()
      setMessage({ kind: 'info', text: success })
      return true
    } catch (error) {
      setMessage({ kind: 'error', text: error.message })
      return false
    } finally {
      setBusy(false)
    }
  }

  async function createSemester(event) {
    event.preventDefault()
    const name = newName.trim()
    await run(async () => {
      const created = await api('/secretary/semesters', { method: 'POST', body: { name } })
      await loadSemesters(created.id)
      setNewName('')
    }, `${name} created. Add courses and a registration period next.`)
  }

  async function savePeriod(period) {
    await run(async () => {
      await api(`/secretary/semesters/${selectedId}/registration-period`, { method: 'PUT', body: { start: `${period.start}:00`, end: `${period.end}:00` } })
      await loadSemesters(selectedId)
    }, 'Registration period saved.')
  }

  async function saveOffering(event) {
    event.preventDefault()
    const code = courses.find((c) => c.id === offering.courseId)?.code ?? 'Course'
    await run(async () => {
      if (editingId) {
        await api(`/secretary/semesters/${selectedId}/offerings/${editingId}`, { method: 'PUT', body: offering })
      } else {
        await api(`/secretary/semesters/${selectedId}/offerings`, { method: 'POST', body: [offering] })
      }
      setOfferings(await api(`/secretary/semesters/${selectedId}/offerings`))
      clearOfferingForm()
    }, editingId ? `${code} updated.` : `${code} added to the curriculum.`)
  }

  /** First click asks for confirmation; the server refuses a course that students already chose. */
  async function removeOffering(o) {
    if (pendingRemoval !== o.id) {
      setPendingRemoval(o.id)
      setMessage(null)
      return
    }
    await run(async () => {
      await api(`/secretary/semesters/${selectedId}/offerings/${o.id}`, { method: 'DELETE' })
      setOfferings(await api(`/secretary/semesters/${selectedId}/offerings`))
      if (editingId === o.id) clearOfferingForm()
    }, `${o.courseCode} removed from the curriculum.`)
    setPendingRemoval(null)
  }

  async function closeRegistration() {
    await run(async () => {
      await api(`/secretary/semesters/${selectedId}/close-registration`, { method: 'POST' })
      await loadSemesters(selectedId)
      setOfferings(await api(`/secretary/semesters/${selectedId}/offerings`))
    }, 'Registration closed. Courses with fewer than 3 students were cancelled and alternates were applied.')
    setConfirmingClose(false)
    clearOfferingForm()
  }

  if (!semesters) return <><Notice message={message} /><p className="muted">Loading semesters…</p></>

  const state = periodState(semester?.registrationPeriod)
  const closed = state.kind === 'closed'
  const willRun = offerings.filter((o) => o.enrolledCount >= o.minStudents).length
  const willCancel = offerings.length - willRun

  return (
    <>
      <div className="page-title">
        <h1>Semesters</h1>
        <p>Publish the curriculum, fix it while registration is open, set the registration period and close it when it ends.</p>
      </div>

      <section className="panel">
        <h2 className="navy">Semester</h2>
        <div className="panel-body">
          <div className="form-row">
            <label className="field" htmlFor="semester">
              Working on
              <select id="semester" value={selectedId ?? ''} onChange={(e) => selectSemester(e.target.value)}>
                {semesters.length === 0 && <option value="">No semesters yet</option>}
                {semesters.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </label>
            <form className="form-row" onSubmit={createSemester}>
              <label className="field" htmlFor="new-semester">
                New semester
                <input id="new-semester" placeholder="Fall 2027" value={newName} onChange={(e) => setNewName(e.target.value)} required />
              </label>
              <div className="actions" style={{ alignSelf: 'end' }}><button className="btn plain" type="submit" disabled={busy}>Create semester</button></div>
            </form>
          </div>
        </div>
      </section>

      <Notice message={message} />

      {semester && (
        <>
          <div className={`period ${state.kind === 'open' ? '' : 'closed'}`}>
            <span><b>{semester.name}</b> · {semester.registrationPeriod ? `${formatDate(semester.registrationPeriod.start)} – ${formatDate(semester.registrationPeriod.end)}` : 'No registration period yet'}</span>
            <span className={`pill ${state.kind === 'open' ? 'open' : 'off'}`}>{state.label}</span>
          </div>

          <div className="split wide-side">
            <section className="panel">
              <h2>Curriculum · {offerings.length} courses</h2>
              <div className="panel-body flush">
                {offerings.length === 0 ? (
                  <EmptyState title="No courses in this semester">Add the first course with the form on the right.</EmptyState>
                ) : (
                  <div className="table-wrap">
                    <table className="grid">
                      <thead><tr><th>Course</th><th>Professor</th><th>Schedule</th><th>Seats</th>{!closed && <><th>If closed now</th><th><span className="sr-only">Actions</span></th></>}</tr></thead>
                      <tbody>
                        {offerings.map((o) => (
                          <tr key={o.id} className={o.id === editingId ? 'selected' : undefined}>
                            <td><span className="code">{o.courseCode}</span> {o.courseName}</td>
                            <td>{o.professorName}</td>
                            <td className="muted">{o.schedule}</td>
                            <td style={{ minWidth: 150 }}><SeatMeter offering={o} /></td>
                            {!closed && <td>{o.enrolledCount >= o.minStudents ? <span className="pill ok">Runs</span> : <span className="pill bad">Will cancel</span>}</td>}
                            {!closed && (
                              <td className="row-action stack">
                                <div className="actions">
                                  {pendingRemoval !== o.id && <button className="btn plain sm" type="button" aria-label={`Edit ${o.courseCode}`} onClick={() => editOffering(o)}>Edit</button>}
                                  <button className={`btn sm ${pendingRemoval === o.id ? '' : 'plain'}`} type="button" disabled={busy} aria-label={pendingRemoval === o.id ? `Confirm removal of ${o.courseCode}` : `Remove ${o.courseCode}`} onClick={() => removeOffering(o)}>
                                    {pendingRemoval === o.id ? 'Confirm' : 'Remove'}
                                  </button>
                                  {pendingRemoval === o.id && <button className="link-btn" type="button" onClick={() => setPendingRemoval(null)}>Keep</button>}
                                </div>
                              </td>
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </section>

            <div className="col">
              {!closed && (
                <section className="panel">
                  <h2>{editingId ? `Edit course · ${offerings.find((o) => o.id === editingId)?.courseCode ?? ''}` : 'Add a course'}</h2>
                  <form className="panel-body form" onSubmit={saveOffering}>
                    <label className="field" htmlFor="offering-course">
                      Course
                      <select id="offering-course" value={offering.courseId} onChange={(e) => setOffering({ ...offering, courseId: e.target.value })} required>
                        <option value="">Choose a course</option>
                        {courses.map((c) => <option key={c.id} value={c.id}>{c.code} · {c.name}</option>)}
                      </select>
                    </label>
                    <label className="field" htmlFor="offering-professor">
                      Professor
                      <select id="offering-professor" value={offering.professorId} onChange={(e) => setOffering({ ...offering, professorId: e.target.value })} required>
                        <option value="">Choose a professor</option>
                        {professors.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                      </select>
                    </label>
                    <label className="field" htmlFor="offering-schedule">
                      Schedule
                      <input id="offering-schedule" placeholder="Mon/Wed 9:00" value={offering.schedule} onChange={(e) => setOffering({ ...offering, schedule: e.target.value })} required />
                    </label>
                    {editingId && <p className="muted">Once students choose a course, only its professor and schedule can change.</p>}
                    <div className="actions">
                      <button className="btn teal" type="submit" disabled={busy}>{editingId ? 'Save changes' : 'Add to curriculum'}</button>
                      {editingId && <button className="btn plain" type="button" disabled={busy} onClick={clearOfferingForm}>Cancel</button>}
                    </div>
                  </form>
                </section>
              )}

              {!closed && (
                <PeriodForm
                  key={`${semester.id}-${semester.registrationPeriod?.start}-${semester.registrationPeriod?.end}`}
                  saved={semester.registrationPeriod}
                  busy={busy}
                  onSave={savePeriod}
                />
              )}

              <section className="panel">
                <h2 className="coral">Close registration</h2>
                <div className="panel-body">
                  {closed ? (
                    <p>Registration for {semester.name} is closed. Running courses and cancellations are final.</p>
                  ) : !confirmingClose ? (
                    <>
                      <p className="muted">Courses with 3 or more students will run. The rest are cancelled and students' alternates take their place.</p>
                      <div className="actions">
                        <button className="btn navy" type="button" disabled={busy || !semester.registrationPeriod} onClick={() => setConfirmingClose(true)}>Close registration…</button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="notice warn">
                        <b>{willRun}</b> course{willRun === 1 ? '' : 's'} will run and <b>{willCancel}</b> will be cancelled. Students can no longer change their registration. This cannot be undone.
                      </div>
                      <div className="actions">
                        <button className="btn" type="button" disabled={busy} onClick={closeRegistration}>Close {semester.name} registration</button>
                        <button className="btn plain" type="button" onClick={() => setConfirmingClose(false)}>Keep it open</button>
                      </div>
                    </>
                  )}
                </div>
              </section>
            </div>
          </div>
        </>
      )}
    </>
  )
}

/** Starts from the saved period; remounted (by key) when another semester or period is loaded. */
function PeriodForm({ saved, busy, onSave }) {
  const [period, setPeriod] = useState({ start: toInputValue(saved?.start), end: toInputValue(saved?.end) })

  function handleSubmit(event) {
    event.preventDefault()
    onSave(period)
  }

  return (
    <section className="panel">
      <h2>Registration period</h2>
      <form className="panel-body form" onSubmit={handleSubmit}>
        <label className="field" htmlFor="period-start">
          Opens
          <input id="period-start" type="datetime-local" value={period.start} onChange={(e) => setPeriod({ ...period, start: e.target.value })} required />
        </label>
        <label className="field" htmlFor="period-end">
          Closes
          <input id="period-end" type="datetime-local" value={period.end} onChange={(e) => setPeriod({ ...period, end: e.target.value })} required />
        </label>
        <div className="actions"><button className="btn plain" type="submit" disabled={busy}>Save period</button></div>
      </form>
    </section>
  )
}
