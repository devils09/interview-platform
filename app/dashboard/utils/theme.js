/**
 * Derives the full THEME object used across all dashboard components
 * from the base theme returned by `useTheme()`.
 */
export function buildTheme(theme) {
  return {
    ...theme,

    /* colour helpers */
    primaryLight: theme.isDark ? `${theme.primary}20` : `${theme.primary}15`,
    primaryMid: theme.isDark ? `${theme.primary}40` : `${theme.primary}30`,
    primaryDark: theme.isDark ? theme.primary : `${theme.primary}cc`,
    primaryHover: theme.isDark ? `${theme.primary}ee` : "#4f46e5",

    success: theme.isDark ? "#34d399" : "#059669",
    successBg: theme.isDark ? "rgba(16, 185, 129, 0.1)" : "#ecfdf5",
    successBorder: theme.isDark ? "rgba(16, 185, 129, 0.2)" : "#a7f3d0",

    warning: theme.isDark ? "#fbbf24" : "#d97706",
    warningBg: theme.isDark ? "rgba(245, 158, 11, 0.1)" : "#fffbeb",
    warningBorder: theme.isDark ? "rgba(245, 158, 11, 0.2)" : "#fde68a",

    danger: theme.isDark ? "#f87171" : "#dc2626",
    dangerBg: theme.isDark ? "rgba(239, 68, 68, 0.1)" : "#fef2f2",
    dangerBorder: theme.isDark ? "rgba(239, 68, 68, 0.2)" : "#fecaca",

    /* shadows */
    shadow: theme.isDark
      ? "0 4px 20px rgba(0,0,0,0.5)"
      : "0 1px 4px rgba(99,102,241,0.06), 0 1px 2px rgba(0,0,0,0.04)",
    shadowMd: theme.isDark
      ? "0 8px 30px rgba(0,0,0,0.6)"
      : "0 4px 16px rgba(99,102,241,0.1), 0 2px 8px rgba(0,0,0,0.05)",
    shadowLg: theme.isDark
      ? "0 12px 40px rgba(0,0,0,0.7)"
      : "0 10px 32px rgba(99,102,241,0.12), 0 4px 12px rgba(0,0,0,0.06)",
    shadowXl: theme.isDark
      ? "0 24px 60px rgba(0,0,0,0.8)"
      : "0 24px 56px rgba(99,102,241,0.14), 0 10px 24px rgba(0,0,0,0.08)",

    /* radii */
    radius: "14px",
    radiusSm: "10px",
    radiusLg: "20px",

    /* aliases */
    surface2: theme.panel,
    borderHover: theme.isDark ? `${theme.primary}80` : "#a5b4fc",
  }
}

/** Status badge colours */
export function statusStyle(status, T) {
  if (status === "completed")
    return { bg: T.successBg, color: T.success, border: T.successBorder }
  if (status === "cancelled")
    return { bg: T.dangerBg, color: T.danger, border: T.dangerBorder }
  return { bg: T.primaryLight, color: T.primary, border: T.primaryMid }
}

/** Verdict colour */
export function verdictColor(verdict, T) {
  const map = {
    "Strong Hire": T.success,
    Hire: "#0284c7",
    Maybe: T.warning,
    "No Hire": T.danger,
  }
  return map[verdict] || T.primary
}

/** Inline-style helpers shared by form modals */
export function fieldInputStyle(T, hasError = false) {
  return {
    width: "100%",
    padding: "12px 16px",
    background: T.surface2,
    border: `1.5px solid ${hasError ? T.danger : T.border}`,
    borderRadius: T.radiusSm,
    fontSize: 14,
    color: T.text,
    outline: "none",
    transition: "all 0.2s",
    fontFamily: "'Archivo', sans-serif",
    boxShadow: hasError ? `0 0 0 3px ${T.dangerBg}` : "none",
  }
}

export function fieldLabelStyle(T) {
  return {
    fontSize: 11,
    fontWeight: 700,
    color: T.textMuted,
    display: "block",
    marginBottom: 8,
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    fontFamily: "'Archivo', sans-serif",
  }
}

/** Status pill style */
export function pillStyle(status, T) {
  const st = statusStyle(status, T)
  return {
    background: st.bg,
    color: st.color,
    border: `1px solid ${st.border}`,
    fontSize: 11,
    fontWeight: 600,
    padding: "4px 12px",
    borderRadius: 9999,
    textTransform: "capitalize",
    letterSpacing: "0.02em",
    fontFamily: "'Archivo', sans-serif",
  }
}
