export function CampusCard({ campus, selected = false }) {
  return (
    <article id={`campus-${campus.slug}`} className={`campus-card ${campus.tone} ${selected ? 'selected' : ''}`}>
      <header>
        <span>{campus.region}</span>
        <h3>{campus.name}</h3>
      </header>
      <div className="campus-body">
        <p className="campus-kind">{campus.kind}</p>
        <p>{campus.text}</p>
        <p className="muted campus-address">{campus.address}</p>
      </div>
    </article>
  )
}
