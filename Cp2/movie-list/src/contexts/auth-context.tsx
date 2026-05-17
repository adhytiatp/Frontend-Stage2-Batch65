import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import type { AuthContextValue, AuthUser, ChildrenProps, LoginPayload } from '../types'

const AuthContext = createContext<AuthContextValue | null>(null)
const TOKEN_KEY = 'movie-list-token'
const USER_KEY = 'movie-list-user'

export function AuthProvider({ children }: ChildrenProps) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY))
  const [user, setUser] = useState<AuthUser | null>(() => {
    const rawUser = localStorage.getItem(USER_KEY)
    return rawUser ? (JSON.parse(rawUser) as AuthUser) : null
  })

  useEffect(() => {
    if (token) {
      localStorage.setItem(TOKEN_KEY, token)
    } else {
      localStorage.removeItem(TOKEN_KEY)
    }
  }, [token])

  useEffect(() => {
    if (user) {
      localStorage.setItem(USER_KEY, JSON.stringify(user))
    } else {
      localStorage.removeItem(USER_KEY)
    }
  }, [user])

  const value = useMemo(
    () => ({
      isAuthenticated: Boolean(token),
      token,
      user,
      login: ({ email, password }: LoginPayload) => {
        if (!email.trim() || !password.trim()) {
          throw new Error('Email dan password wajib diisi.')
        }

        const fakeToken = `token-${Date.now()}`
        const nextUser = {
          name: email.split('@')[0],
          email,
        }

        setToken(fakeToken)
        setUser(nextUser)
      },
      logout: () => {
        setToken(null)
        setUser(null)
      },
    }),
    [token, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }

  return context
}
