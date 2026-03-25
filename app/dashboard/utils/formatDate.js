/**
 * Formats a timestamp for display.
 * Supports relative labels (Today, Tomorrow, Yesterday) and optional time.
 */
export function formatDate(timestamp, options = {}) {
  if (!timestamp) return "Not scheduled"

  const date = new Date(timestamp)
  const now = new Date()
  const diffDays = Math.floor((date - now) / (1000 * 60 * 60 * 24))

  if (options.relative && diffDays === 0) return "Today"
  if (options.relative && diffDays === 1) return "Tomorrow"
  if (options.relative && diffDays === -1) return "Yesterday"

  return date.toLocaleString("en-US", {
    day: "numeric",
    month: "short",
    year: date.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
    hour: options.time ? "2-digit" : undefined,
    minute: options.time ? "2-digit" : undefined,
    ...options,
  })
}
