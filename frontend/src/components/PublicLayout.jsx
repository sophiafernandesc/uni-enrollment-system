import { Link, NavLink } from 'react-router'
import { HOME_BY_ROLE, useAuth } from '../auth/useAuth.js'
import { Crest } from './Crest.jsx'
import { Logo } from './Logo.jsx'
import { Ticker } from './Ticker.jsx'

const MENU = [
  { to: '/', label: 'Home', end: true },
  { to: '/programs', label: 'Programs' },
  { to: '/campuses', label: 'Campuses' },
  { to: '/news', label: 'News' },
  { to: '/calendar', label: 'Calendar' },
  { to: '/athletics', label: 'Athletics' },
]

export function PublicLayout({ children }) {
  const { session } = useAuth()
  return (
    <div className="site">
      <header className="mast">
        <Logo />
        <div className="mast-util">
          <span className="mast-place">Ocean Beach · Vice City · Leonida</span>
          <NavLink className="btn navy" to={session ? HOME_BY_ROLE[session.role] : '/login'}>
            {session ? 'Back to PalmNet' : 'Sign in to PalmNet'}
          </NavLink>
        </div>
      </header>
      <nav className="topnav" aria-label="Main">
        {MENU.map((item) => (
          <NavLink key={item.to} to={item.to} end={item.end}>{item.label}</NavLink>
        ))}
      </nav>
      <Ticker />
      <main className="site-main">{children}</main>
      <div className="sunbar" />
      <footer className="foot">
        <div className="wrap foot-grid">
          <div className="foot-brand">
            <Crest aria-hidden="true" title="" />
            <div>
              <b>Vice City International University</b>
              <p>1200 Ocean Drive, Vice City, Leonida</p>
              <p className="foot-tagline">Your future has a place in the sun.</p>
            </div>
          </div>
          <div>
            <h2>Explore</h2>
            <Link to="/programs">Programs</Link>
            <Link to="/campuses">Campuses</Link>
            <Link to="/news">Campus news</Link>
            <Link to="/athletics">Go Flamingos</Link>
          </div>
          <div>
            <h2>Students</h2>
            <Link to="/login">PalmNet sign in</Link>
            <Link to="/calendar">Academic calendar</Link>
            <Link to="/news/spring-2027-registration">Spring 2027 registration</Link>
            <Link to="/news/hurricane-plan">Hurricane plan</Link>
          </div>
          <div>
            <h2>Contact</h2>
            <p>(305) 555-0187</p>
            <p>Registrar: Deco Hall, room 101</p>
            <p>Lost &amp; found: ask the pelican</p>
          </div>
        </div>
        <div className="wrap foot-legal">
          <span>© 1987–2026 Vice City International University</span>
          <span>VCIU is a fictional university created for a class project.</span>
        </div>
      </footer>
    </div>
  )
}
