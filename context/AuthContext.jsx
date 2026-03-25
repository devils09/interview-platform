"use client"
import { createContext, useContext, useState, useCallback } from "react"

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  const login = useCallback(async (email, password) => {
    setLoading(true)
    try {
      // Placeholder login logic
      setUser({ name: "Demo User", email })
    } finally {
      setLoading(false)
    }
  }, [])

  const logout = useCallback(() => {
    setUser(null)
  }, [])

  const saveInterview = useCallback(async (interview) => {
    const stored = JSON.parse(localStorage.getItem("iv-interviews") || "[]")
    const idx = stored.findIndex((i) => i.id === interview.id)
    if (idx >= 0) stored[idx] = interview
    else stored.push(interview)
    localStorage.setItem("iv-interviews", JSON.stringify(stored))
  }, [])

  const getInterviews = useCallback(async () => {
    return JSON.parse(localStorage.getItem("iv-interviews") || "[]")
  }, [])

  const deleteInterview = useCallback(async (id) => {
    const stored = JSON.parse(localStorage.getItem("iv-interviews") || "[]")
    localStorage.setItem(
      "iv-interviews",
      JSON.stringify(stored.filter((i) => i.id !== id))
    )
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        saveInterview,
        getInterviews,
        deleteInterview,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
