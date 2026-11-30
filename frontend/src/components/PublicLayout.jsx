import { NavLink } from 'react-router'
import { useAuth, HOME_BY_ROLE } from '../auth/useAuth.js'
import { Logo } from './Logo.jsx'

export function PublicLayout({ children }) {
  const { session } = useAuth()
  return (
    <>
      <header className="mast">
        <Logo />
        <div className="mast-util">
          <span>Alumni · Library · Careers</span>
          <NavLink className="btn navy" to={session ? HOME_BY_ROLE[session.role] : '/login'}>
            {session ? 'Back to the portal' : 'Student Portal'}
          </NavLink>
        </div>
      </header>
      <nav className="topnav" aria-label="Main">
        <NavLink to="/" end>Home</NavLink>
        <a href="/#programs">Programs</a>
        <a href="/#news">News</a>
        <a href="/#athletics">Athletics</a>
        <NavLink to="/login">Sign in</NavLink>
      </nav>
      {children}
      <div className="sunbar" />
      <footer className="foot">
        <div className="wrap">
          <span>© 2026 Vice City International University · 1200 Ocean Drive, Vice City, Leonida</span>
          <span>VCIU is a fictional university made for a class project.</span>
        </div>
      </footer>
    </>
  )
}
