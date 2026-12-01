export function CampusCard({ campus, compact = false }) {
  return (
    <article className={`campus-card ${campus.tone}`}>
      <header>
        <span>{campus.region}</span>
        <h3>{campus.name}</h3>
      </header>
      <div className="campus-body">
        <p className="campus-kind">{campus.kind}</p>
        <p>{campus.text}</p>
        {!compact && <p className="muted campus-address">{campus.address}</p>}
      </div>
    </article>
  )
}
