import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { api } from '../api/client.js'
import { Ads } from '../components/Ads.jsx'
import { MonthCalendar } from '../components/MonthCalendar.jsx'
import { PageHeader } from '../components/PageHeader.jsx'
import { PublicLayout } from '../components/PublicLayout.jsx'
import { CALENDAR_KINDS, TERMS } from '../content/calendar.js'
import { dayParts, formatDay, todayIso } from '../utils/format.js'

function when(event) {
  return event.end ? `${formatDay(event.date)} – ${formatDay(event.end)}` : formatDay(event.date)
}

const timeFormat = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' })

/** The registration event with the period the secretary's office set in PalmNet, when there is one. */
function withLivePeriod(event, period) {
  if (!event.live || event.live !== period?.semesterName || !period.start || !period.end) return event
  const end = period.end.slice(0, 10)
  const closes = timeFormat.format(new Date(period.end))
  return {
    ...event,
    date: period.start.slice(0, 10),
    end,
    closed: period.closed,
    fromPalmNet: true,
    note: period.closed
      ? 'Registration is closed. Course status is posted on PalmNet.'
      : `Choose 4 first-choice courses and up to 2 alternates. Closes ${formatDay(end)} at ${closes}.`,
  }
}

/** Past, happening now, or the next date coming up. */
function statusOf(event, today, nextDate) {
  if (event.closed || (event.end ?? event.date) < today) return 'past'
  if (event.date <= today) return 'now'
  return event.date === nextDate ? 'next' : 'upcoming'
}

export function CalendarPage() {
  const today = todayIso()
  const [period, setPeriod] = useState(null)

  useEffect(() => {
    api('/public/registration-period', { anonymous: true })
      .then(setPeriod)
      .catch(() => setPeriod(null))
  }, [])

  const terms = TERMS.map((term) => ({
    ...term,
    events: term.events.map((event) => withLivePeriod(event, period)).sort((a, b) => a.date.localeCompare(b.date)),
  }))
  const events = terms.flatMap((term) => term.events)
  const nextDate = events.map((e) => e.date).filter((date) => date > today).sort()[0]

  return (
    <PublicLayout>
      <PageHeader title="Academic Calendar" kicker="Office of the Registrar" crumbs={[{ label: 'Calendar' }]}>
        Registration, classes, exams and holidays for Fall 2026 and Spring 2027.
      </PageHeader>
      <div className="wrap home-body">
        <div className="col">
          {terms.map((term) => (
            <section key={term.name} className="panel">
              <h2 className={term.name.startsWith('Spring') ? 'navy' : undefined}>{term.name}</h2>
              <div className="panel-body">
                <ol className="cal-list">
                  {term.events.map((event) => {
                    const { month, day } = dayParts(event.date)
                    const status = statusOf(event, today, nextDate)
                    return (
                      <li key={`${event.date}-${event.title}`} className={`cal-event ${status}`}>
                        <div className="date">{month}<b>{day}</b></div>
                        <div>
                          <div className="cal-tags">
                            <span className={`cal-kind kind-${event.kind}`}>{CALENDAR_KINDS[event.kind]}</span>
                            {status === 'now' && <span className="pill ok">Happening now</span>}
                            {status === 'next' && <span className="pill open">Next up</span>}
                          </div>
                          <h3>{event.link ? <Link to={event.link}>{event.title}</Link> : event.title}</h3>
                          <p className="cal-when">{when(event)}{event.fromPalmNet && <span className="cal-source"> · Updated from PalmNet</span>}</p>
                          {event.note && <p>{event.note}</p>}
                        </div>
                      </li>
                    )
                  })}
                </ol>
              </div>
            </section>
          ))}
        </div>

        <aside className="col">
          <section className="panel">
            <h2 className="navy">Month at a glance</h2>
            <div className="panel-body">
              <MonthCalendar events={events} today={today} />
            </div>
          </section>
          <section className="panel">
            <h2 className="coral">Good to know</h2>
            <div className="panel-body cal-notes">
              <p>Registering and cancelling courses is only possible on PalmNet while registration is open.</p>
              <p>A course runs with at least 3 students and closes at 60.</p>
              <p>Classes cancelled for a hurricane warning are announced on PalmNet. See the <Link to="/news/hurricane-plan">hurricane plan</Link>.</p>
              <Link className="btn teal sm" to="/login">Sign in to PalmNet</Link>
            </div>
          </section>
          <Ads />
        </aside>
      </div>
    </PublicLayout>
  )
}
