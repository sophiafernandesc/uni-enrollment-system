import { NavLink } from 'react-router'
import { useAuth } from '../auth/useAuth.js'
import { Logo } from './Logo.jsx'

const MENU = {
  STUDENT: [{ to: '/student', label: 'Registration' }],
  PROFESSOR: [{ to: '/professor', label: 'My courses' }],
  SECRETARY: [
    { to: '/secretary', label: 'Semesters' },
    { to: '/secretary/records', label: 'Academic records' },
  ],
}

const ROLE_LABEL = { STUDENT: 'Student', PROFESSOR: 'Faculty', SECRETARY: 'Registrar' }

/** PalmNet, the portal VCIU launched in 2005 and last redesigned in 2012. */
export function PortalLayout({ children }) {
  const { session, logout } = useAuth()
  return (
    <div className="portal">
      <header className="portal-bar">
        <Logo />
        <div className="portal-user">
          <span className="muted">PalmNet Portal</span>
          <b>{session.name}</b>
          <button className="btn plain sm" type="button" onClick={logout}>Sign out</button>
        </div>
      </header>
      <div className="portal-main">
        <nav className="side" aria-label="Portal">
          <div className="who">
            <b>{session.name}</b>
            <span>{ROLE_LABEL[session.role]}</span>
          </div>
          {MENU[session.role].map((item) => (
            <NavLink key={item.to} to={item.to} end>{item.label}</NavLink>
          ))}
          <NavLink to="/">Public website</NavLink>
        </nav>
        <main className="content">{children}</main>
      </div>
      <footer className="portal-foot">
        <span>PalmNet v2.0 (2012) · Best viewed at 1024×768</span>
        <span>Office of Information Technology, Deco Hall</span>
      </footer>
    </div>
  )
}
