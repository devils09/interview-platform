"use client"
import { createContext, useContext, useState, useCallback } from "react"

const ThemeContext = createContext(null)

const lightTheme = {
  isDark: false,
  primary: "#6366f1",
  bg: "#f8fafc",
  surface: "#ffffff",
  panel: "#f1f5f9",
  text: "#1e293b",
  textMuted: "#64748b",
  textLight: "#94a3b8",
  border: "#e2e8f0",
}

const darkTheme = {
  isDark: true,
  primary: "#818cf8",
  bg: "#0f172a",
  surface: "#1e293b",
  panel: "#334155",
  text: "#f1f5f9",
  textMuted: "#94a3b8",
  textLight: "#64748b",
  border: "#334155",
}

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(false)
  const theme = isDark ? darkTheme : lightTheme

  const toggleTheme = useCallback(() => setIsDark((p) => !p), [])

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider")
  return ctx
}
