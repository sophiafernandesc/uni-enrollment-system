import { useContext } from 'react'
import { AuthContext } from './context.js'

export function useAuth() {
  return useContext(AuthContext)
}

/** Where each role lands after signing in. */
export const HOME_BY_ROLE = {
  STUDENT: '/student',
  PROFESSOR: '/professor',
  SECRETARY: '/secretary',
}
