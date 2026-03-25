"use client"
import { useState } from "react"

/**
 * useState backed by localStorage so values survive page reloads.
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    if (typeof window === "undefined") return initialValue
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch {
      return initialValue
    }
  })

  const setValue = (value) => {
    try {
      const next = value instanceof Function ? value(storedValue) : value
      setStoredValue(next)
      if (typeof window !== "undefined") {
        window.localStorage.setItem(key, JSON.stringify(next))
      }
    } catch (err) {
      console.error(`useLocalStorage(${key}):`, err)
    }
  }

  return [storedValue, setValue]
}
