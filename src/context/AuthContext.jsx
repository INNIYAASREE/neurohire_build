import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

const USERS_KEY = 'neurohire_users'
const SESSION_KEY = 'neurohire_session'

export function getUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY) || '{}') } catch { return {} }
}
export function saveUsers(u) { localStorage.setItem(USERS_KEY, JSON.stringify(u)) }
export function getStoredSession() {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null') } catch { return null }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredSession())

  function login(userData) {
    const session = { ...userData, password: undefined }
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    setUser(session)
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }

  function updateUser(updated) {
    const session = { ...updated, password: undefined }
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    setUser(session)
    // also persist to users store
    const users = getUsers()
    if (users[updated.email]) {
      users[updated.email] = { ...users[updated.email], ...updated }
      saveUsers(users)
    }
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() { return useContext(AuthContext) }
