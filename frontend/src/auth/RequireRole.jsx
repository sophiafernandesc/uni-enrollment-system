import { Navigate } from 'react-router'
import { HOME_BY_ROLE, useAuth } from './useAuth.js'

export function RequireRole({ role, children }) {
  const { session } = useAuth()
  if (!session) return <Navigate to="/login" replace />
  if (session.role !== role) return <Navigate to={HOME_BY_ROLE[session.role]} replace />
  return children
}
