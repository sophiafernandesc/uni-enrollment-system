import { Link } from 'react-router'

/** Sunset band at the top of each public page, with a 2012-style breadcrumb. */
export function PageHeader({ title, kicker, children, crumbs = [] }) {
  return (
    <header className="page-hero">
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {crumbs.map((crumb) => (
            <span key={crumb.label}>
              {' › '}
              {crumb.to ? <Link to={crumb.to}>{crumb.label}</Link> : crumb.label}
            </span>
          ))}
        </nav>
        {kicker && <p className="kicker">{kicker}</p>}
        <h1>{title}</h1>
        {children && <p className="page-hero-lede">{children}</p>}
      </div>
    </header>
  )
}
