"use client"
import { useEffect } from "react"

/**
 * Fires `callback` when a click lands outside the element held by `ref`.
 */
export function useClickOutside(ref, callback) {
  useEffect(() => {
    function handleClick(event) {
      if (ref.current && !ref.current.contains(event.target)) {
        callback()
      }
    }
    document.addEventListener("mousedown", handleClick)
    return () => document.removeEventListener("mousedown", handleClick)
  }, [ref, callback])
}
