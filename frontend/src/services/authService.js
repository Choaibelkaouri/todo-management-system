import { api, TOKEN_KEY, USER_KEY } from './api'

function pickToken(payload) {
  if (!payload || typeof payload !== 'object') return null
  return (
    payload.accessToken ??
    payload.token ??
    payload.jwt ??
    payload.data?.accessToken ??
    payload.data?.token ??
    null
  )
}

function pickUser(payload) {
  if (!payload || typeof payload !== 'object') return null
  const u = payload.user ?? payload.data?.user ?? payload.profile ?? null
  if (u && typeof u === 'object') return u
  if (payload.email && payload.id) return { id: payload.id, email: payload.email, name: payload.name }
  return null
}

export async function login(credentials) {
  const { data } = await api.post('/auth/login', credentials)
  const token = pickToken(data)
  const user = pickUser(data) ?? { email: credentials.email }
  if (token) {
    localStorage.setItem(TOKEN_KEY, token)
    localStorage.setItem(USER_KEY, JSON.stringify(user))
  }
  return { token, user, raw: data }
}

export async function register(payload) {
  const { data } = await api.post('/auth/register', payload)
  const token = pickToken(data)
  const user = pickUser(data) ?? { email: payload.email, name: payload.name }
  if (token) {
    localStorage.setItem(TOKEN_KEY, token)
    localStorage.setItem(USER_KEY, JSON.stringify(user))
  }
  return { token, user, raw: data }
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}

export function readStoredAuth() {
  const token = localStorage.getItem(TOKEN_KEY)
  let user = null
  const raw = localStorage.getItem(USER_KEY)
  if (raw) {
    try {
      user = JSON.parse(raw)
    } catch {
      user = null
    }
  }
  return { token, user }
}
