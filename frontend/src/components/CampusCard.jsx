import { CampusScene } from './CampusScene.jsx'

export function CampusCard({ campus, selected = false }) {
  return (
    <article id={`campus-${campus.slug}`} className={`campus-card ${campus.tone} ${selected ? 'selected' : ''}`}>
      <header>
        <span>{campus.region}</span>
        <h3>{campus.name}</h3>
      </header>
      <CampusScene slug={campus.slug} />
      <div className="campus-body">
        <p className="campus-kind">{campus.kind}</p>
        <p className="campus-focus">{campus.focus}</p>
        <p>{campus.text}</p>
        <p className="muted campus-address">{campus.address}</p>
      </div>
    </article>
  )
}
