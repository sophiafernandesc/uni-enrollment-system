import { useState } from 'react'
import { CALENDAR_KINDS } from '../content/calendar.js'
import { parseDay } from '../utils/format.js'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
/** When events overlap on a day, the cell takes the color of the first kind in this list. */
const PRIORITY = ['event', 'break', 'exams', 'classes', 'billing', 'registration']
const monthTitle = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' })

const monthIndex = (isoDate) => {
  const date = parseDay(isoDate)
  return date.getFullYear() * 12 + date.getMonth()
}

/** Month grid with the calendar's events, browsable from the first to the last month that has one. */
export function MonthCalendar({ events, today }) {
  const first = Math.min(...events.map((e) => monthIndex(e.date)))
  const last = Math.max(...events.map((e) => monthIndex(e.end ?? e.date)))
  const [month, setMonth] = useState(Math.min(Math.max(monthIndex(today), first), last))

  const year = Math.floor(month / 12)
  const start = new Date(year, month % 12, 1)
  const daysInMonth = new Date(year, month % 12 + 1, 0).getDate()
  const iso = (day) => `${year}-${String(month % 12 + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
  const cells = [...Array(start.getDay()).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)]
  const weeks = Array.from({ length: Math.ceil(cells.length / 7) }, (_, w) => cells.slice(w * 7, w * 7 + 7))

  function eventsOn(day) {
    const date = iso(day)
    return events
      .filter((e) => e.date <= date && date <= (e.end ?? e.date))
      .sort((a, b) => PRIORITY.indexOf(a.kind) - PRIORITY.indexOf(b.kind))
  }

  return (
    <div className="month-cal">
      <div className="month-cal-head">
        <button className="btn plain sm" type="button" onClick={() => setMonth(month - 1)} disabled={month <= first} aria-label="Previous month">‹</button>
        <b aria-live="polite">{monthTitle.format(start)}</b>
        <button className="btn plain sm" type="button" onClick={() => setMonth(month + 1)} disabled={month >= last} aria-label="Next month">›</button>
      </div>
      <table>
        <thead><tr>{WEEKDAYS.map((d) => <th key={d} scope="col"><abbr title={d}>{d[0]}</abbr></th>)}</tr></thead>
        <tbody>
          {weeks.map((week, w) => (
            <tr key={w}>
              {Array.from({ length: 7 }, (_, i) => week[i] ?? null).map((day, i) => {
                if (!day) return <td key={i} />
                const onDay = eventsOn(day)
                const classes = [onDay[0] && `kind-${onDay[0].kind}`, iso(day) === today && 'today'].filter(Boolean).join(' ')
                return (
                  <td key={i} className={classes || undefined} title={onDay.map((e) => e.title).join(' · ') || undefined}>
                    {day}
                    {iso(day) === today && <span className="sr-only"> (today)</span>}
                    {onDay.length > 0 && <span className="sr-only">: {onDay.map((e) => e.title).join(', ')}</span>}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="month-cal-legend">
        {PRIORITY.map((kind) => <li key={kind} className={`kind-${kind}`}>{CALENDAR_KINDS[kind]}</li>)}
      </ul>
    </div>
  )
}
