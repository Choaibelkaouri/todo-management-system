import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import * as authService from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [{ token, user }, setState] = useState(() => {
    const s = authService.readStoredAuth()
    return { token: s.token, user: s.user }
  })

  const login = useCallback(async (credentials) => {
    const { token: t, user: u } = await authService.login(credentials)
    setState({ token: t ?? null, user: t ? u ?? null : null })
    return { token: t, user: u }
  }, [])

  const register = useCallback(async (payload) => {
    const { token: t, user: u } = await authService.register(payload)
    if (t) {
      setState({ token: t, user: u ?? null })
    } else {
      setState({ token: null, user: null })
    }
    return { token: t, user: u }
  }, [])

  const logout = useCallback(() => {
    authService.logout()
    setState({ token: null, user: null })
  }, [])

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token),
      login,
      register,
      logout,
    }),
    [token, user, login, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
