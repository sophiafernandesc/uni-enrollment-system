import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router'
import { api, loadSession, saveSession, setUnauthorizedHandler } from '../api/client.js'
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

  const login = useCallback(async (username, password) => {
    const response = await api('/auth/login', { method: 'POST', body: { username, password } })
    saveSession(response)
    setSession(response)
    return response
  }, [])

  const value = useMemo(() => ({ session, login, logout }), [session, login, logout])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
