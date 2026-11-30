import { Link } from 'react-router'
import deco from '../assets/deco-flamingo.png'
import { PublicLayout } from '../components/PublicLayout.jsx'

export function NotFoundPage() {
  return (
    <PublicLayout>
      <div className="wrap notfound">
        <img src={deco} alt="Deco the Flamingo standing on one leg" />
        <div className="col">
          <h1>404</h1>
          <p className="quote">Deco looked everywhere. This page is not on campus.</p>
          <p className="muted">The address may be mistyped, or the page moved during the 2012 redesign.</p>
          <div className="actions"><Link className="btn" to="/">Back to the home page</Link></div>
        </div>
      </div>
    </PublicLayout>
  )
}
