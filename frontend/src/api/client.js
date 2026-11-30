const BASE_URL = import.meta.env.VITE_API_URL ?? '/api'
const SESSION_KEY = 'vciu.session'

export function loadSession() {
  try {
    const session = JSON.parse(localStorage.getItem(SESSION_KEY))
    return session?.token ? session : null
  } catch {
    return null
  }
}

export function saveSession(session) {
  try {
    if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    else localStorage.removeItem(SESSION_KEY)
  } catch {
    // Private mode: the session lasts until the tab closes.
  }
}

/** Raised for any non-2xx response. `message` is the API's problem detail, ready to show. */
export class ApiError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

let onUnauthorized = () => {}
export function setUnauthorizedHandler(handler) {
  onUnauthorized = handler
}

export async function api(path, { method = 'GET', body } = {}) {
  const headers = {}
  const token = loadSession()?.token
  if (token) headers.Authorization = `Bearer ${token}`
  if (body !== undefined) headers['Content-Type'] = 'application/json'

  let response
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    throw new ApiError(0, 'The portal is not reachable. Check that the API is running and try again.')
  }

  if (response.status === 204) return null
  const data = await response.json().catch(() => null)
  if (response.ok) return data

  if (response.status === 401 && token) {
    onUnauthorized()
    throw new ApiError(401, 'Your session expired. Sign in again.')
  }
  if (response.status === 403) {
    throw new ApiError(403, 'You do not have access to this page.')
  }
  throw new ApiError(response.status, data?.detail ?? 'Something went wrong. Try again.')
}
