import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router'
import { api, loadSession, saveRememberedUsername, saveSession, setUnauthorizedHandler } from '../api/client.js'
import { AuthContext } from './context.js'

export function AuthProvider({ children }) {
  const [session, setSession] = useState(loadSession)
  const navigate = useNavigate()

  const logout = useCallback(() => {
    saveSession(null)
    setSession(null)
    navigate('/login')
  }, [navigate])

  useEffect(() => setUnauthorizedHandler(logout), [logout])

  /** `remember` keeps the session after the browser closes and pre-fills the username next time. */
  const login = useCallback(async (username, password, remember = false) => {
    const response = await api('/auth/login', { method: 'POST', body: { username, password } })
    saveSession(response, remember)
    saveRememberedUsername(remember ? username : null)
    setSession(response)
    return response
  }, [])

  const value = useMemo(() => ({ session, login, logout }), [session, login, logout])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
