"use client"
import styles from "../dashboard.module.css"

const ICONS = { analytics: "\uD83D\uDCCA", team: "\uD83D\uDC65", settings: "\u2699\uFE0F" }

export default function PlaceholderTab({ tabId, THEME }) {
  return (
    <div
      className={styles.fadeIn}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "100px 0",
        textAlign: "center",
      }}
    >
      <div
        style={{
          width: 68,
          height: 68,
          background: THEME.primaryLight,
          border: `1.5px solid ${THEME.primaryMid}`,
          borderRadius: 18,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 34,
          marginBottom: 18,
        }}
      >
        {ICONS[tabId] || "\u2699\uFE0F"}
      </div>
      <h2
        style={{
          fontSize: 20,
          fontWeight: 800,
          color: THEME.text,
          margin: "0 0 8px",
          textTransform: "capitalize",
          fontFamily: "'Syne', sans-serif",
        }}
      >
        {tabId}
      </h2>
      <p style={{ fontSize: 13, color: THEME.textMuted }}>
        This module is currently under development.
      </p>
    </div>
  )
}
