const BASE_URL = import.meta.env.VITE_API_URL ?? '/api'
const SESSION_KEY = 'vciu.session'
const USERNAME_KEY = 'vciu.username'

// "Remember me" keeps the session in localStorage (survives closing the browser);
// otherwise it lives in sessionStorage and ends with the tab. The password is never stored.
function read(storage, key) {
  try {
    return storage.getItem(key)
  } catch {
    return null
  }
}

function write(storage, key, value) {
  try {
    if (value == null) storage.removeItem(key)
    else storage.setItem(key, value)
  } catch {
    // Storage blocked (private mode): the session stays in memory until the page reloads.
  }
}

export function loadSession() {
  try {
    const session = JSON.parse(read(localStorage, SESSION_KEY) ?? read(sessionStorage, SESSION_KEY))
    return session?.token ? session : null
  } catch {
    return null
  }
}

export function saveSession(session, remember = false) {
  write(localStorage, SESSION_KEY, null)
  write(sessionStorage, SESSION_KEY, null)
  if (session) write(remember ? localStorage : sessionStorage, SESSION_KEY, JSON.stringify(session))
}

export function loadRememberedUsername() {
  return read(localStorage, USERNAME_KEY) ?? ''
}

export function saveRememberedUsername(username) {
  write(localStorage, USERNAME_KEY, username || null)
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

/** Calls the API. `anonymous` leaves the token out, for public data on the public website. */
export async function api(path, { method = 'GET', body, anonymous = false } = {}) {
  const headers = {}
  const token = anonymous ? null : loadSession()?.token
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
