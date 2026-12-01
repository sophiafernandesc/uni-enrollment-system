const dateFormat = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
const moneyFormat = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

/** Example tuition rate shown in the portal. */
export const PRICE_PER_CREDIT = 412

export function formatDate(iso) {
  return iso ? dateFormat.format(new Date(iso)) : '—'
}

export function formatMoney(value) {
  return moneyFormat.format(value)
}

/** "2026-11-23T00:00:00" → value for <input type="datetime-local">. */
export function toInputValue(iso) {
  return iso ? iso.slice(0, 16) : ''
}

export function periodState(period, now = new Date()) {
  if (!period) return { kind: 'none', label: 'No registration period' }
  if (period.closed) return { kind: 'closed', label: 'Closed' }
  const start = new Date(period.start)
  const end = new Date(period.end)
  if (now < start) return { kind: 'scheduled', label: `Opens ${formatDate(period.start)}` }
  if (now > end) return { kind: 'ended', label: 'Ended, waiting to be closed' }
  const days = Math.ceil((end - now) / 86_400_000)
  return { kind: 'open', label: days <= 1 ? 'Last day' : `${days} days left` }
}

/** Pill for a course offering, from the seat count and its status. */
export function offeringState(offering) {
  if (offering.status === 'ACTIVE') return { kind: 'ok', label: 'Running' }
  if (offering.status === 'CANCELLED') return { kind: 'off', label: 'Cancelled' }
  if (offering.enrolledCount >= offering.maxStudents) return { kind: 'full', label: 'Full' }
  if (offering.enrolledCount < offering.minStudents) return { kind: 'risk', label: `At risk · min ${offering.minStudents}` }
  if (offering.enrolledCount >= offering.maxStudents - 5) return { kind: 'few', label: 'Few seats' }
  return { kind: 'open', label: 'Open' }
}

export const ENROLLMENT_STATUS = {
  ACTIVE: { kind: 'ok', label: 'Enrolled' },
  CANCELLED: { kind: 'off', label: 'Removed by you' },
  COURSE_CANCELLED: { kind: 'bad', label: 'Course cancelled' },
  DISCARDED: { kind: 'off', label: 'Not needed' },
}

/** Calendar dates ("2026-12-05") without a time zone shift. */
export function parseDay(isoDate) {
  const [y, m, d] = isoDate.split('-').map(Number)
  return new Date(y, m - 1, d)
}

const dayFormat = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })

export function formatDay(isoDate) {
  return dayFormat.format(parseDay(isoDate))
}

/** For the calendar badges: { month: 'Nov', day: 23 }. */
export function dayParts(isoDate) {
  const date = parseDay(isoDate)
  return { month: date.toLocaleString('en-US', { month: 'short' }), day: date.getDate() }
}

/** Today as a calendar date ("2026-12-01"), in the visitor's time zone. */
export function todayIso(now = new Date()) {
  const pad = (n) => String(n).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}
