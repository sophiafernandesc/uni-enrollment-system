import { offeringState } from '../utils/format.js'

export function OfferingPill({ offering }) {
  const state = offeringState(offering)
  return <span className={`pill ${state.kind}`}>{state.label}</span>
}

/** Seats taken out of 60, with a tick at the 3-student minimum. */
export function SeatMeter({ offering }) {
  const { kind } = offeringState(offering)
  const width = Math.max((offering.enrolledCount / offering.maxStudents) * 100, 1.5)
  return (
    <div className="seats">
      <div className="seats-row">
        <span>{offering.enrolledCount} / {offering.maxStudents}</span>
        <OfferingPill offering={offering} />
      </div>
      <div className={`meter ${kind}`} role="img" aria-label={`${offering.enrolledCount} of ${offering.maxStudents} seats taken`}>
        <i style={{ width: `${width}%` }} />
        <span className="min" />
      </div>
    </div>
  )
}
