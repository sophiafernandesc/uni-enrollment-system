import { useState } from 'react'
import { useNavigate } from 'react-router'
import deco from '../assets/deco-flamingo.svg'
import { HOME_BY_ROLE, useAuth } from '../auth/useAuth.js'
import { Notice } from '../components/Notice.jsx'
import { PublicLayout } from '../components/PublicLayout.jsx'

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState(null)

  async function handleSubmit(event) {
    event.preventDefault()
    setBusy(true)
    setMessage(null)
    try {
      const session = await login(username.trim(), password)
      navigate(HOME_BY_ROLE[session.role], { replace: true })
    } catch (error) {
      setMessage({ kind: 'error', text: error.message })
      setBusy(false)
    }
  }

  return (
    <PublicLayout>
      <div className="wrap login-grid">
        <section className="panel">
          <h1 className="sr-only">Sign in to PalmNet</h1>
          <h2 className="navy">PalmNet Sign In</h2>
          <form className="panel-body form" onSubmit={handleSubmit}>
            <p className="muted">Students, faculty and the Registrar's Office use the same sign in.</p>
            <label className="field" htmlFor="username">
              Username
              <input id="username" autoComplete="username" value={username} onChange={(e) => setUsername(e.target.value)} required />
            </label>
            <label className="field" htmlFor="password">
              Password
              <input id="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </label>
            <Notice message={message} />
            <div className="actions">
              <button className="btn lg" type="submit" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
            </div>
          </form>
        </section>
        <div className="col">
          <div className="deco-card">
            <img src={deco} alt="Deco the Flamingo" />
            <div>
              <p className="quote">“Forgot your password? So did Deco.”</p>
              <p className="muted">Visit the Registrar's Office in Deco Hall, room 101. Bring a photo ID and patience.</p>
            </div>
          </div>
          <div className="notice">
            <b>Demo accounts</b> (password <code>sunshine87</code>): student <code>ana.ribeiro</code>, professor <code>dana.whitlock</code>, registrar <code>registrar</code>.
          </div>
        </div>
      </div>
    </PublicLayout>
  )
}
