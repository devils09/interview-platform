"use client"
import { useState, useEffect } from "react"
import { createPortal } from "react-dom"
import styles from "../dashboard.module.css"

/**
 * Reusable modal shell for question add/edit forms.
 */
export default function QuestionModal({
  THEME,
  title,
  onClose,
  onSubmit,
  submitLabel,
  children,
}) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  if (!mounted) return null

  return createPortal(
    <div
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={styles.overlay}
      style={{ background: "rgba(20, 18, 60, 0.45)" }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={styles.scaleIn}
        style={{
          background: THEME.surface,
          width: "100%",
          maxWidth: 520,
          borderRadius: 20,
          boxShadow: THEME.shadowXl,
          border: `1.5px solid ${THEME.border}`,
          display: "flex",
          flexDirection: "column",
          maxHeight: "calc(100vh - 80px)",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "22px 28px 20px",
            borderBottom: `1.5px solid ${THEME.border}`,
            background: THEME.surface2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: 0,
          }}
        >
          <h3
            style={{
              fontSize: 17,
              fontWeight: 800,
              margin: 0,
              color: THEME.text,
              fontFamily: "'Syne', sans-serif",
            }}
          >
            {title}
          </h3>
          <button
            onClick={onClose}
            style={{
              width: 30,
              height: 30,
              borderRadius: 8,
              border: `1.5px solid ${THEME.border}`,
              background: "transparent",
              color: THEME.textMuted,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 16,
              transition: "all 0.2s",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = THEME.dangerBg
              e.currentTarget.style.borderColor = THEME.dangerBorder
              e.currentTarget.style.color = THEME.danger
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = "transparent"
              e.currentTarget.style.borderColor = THEME.border
              e.currentTarget.style.color = THEME.textMuted
            }}
          >
            &#10005;
          </button>
        </div>

        {/* Body */}
        <div
          style={{
            padding: "22px 28px",
            overflowY: "auto",
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {children}
        </div>

        {/* Footer */}
        <div
          style={{
            padding: "16px 28px",
            borderTop: `1.5px solid ${THEME.border}`,
            display: "flex",
            gap: 10,
            background: THEME.surface2,
            flexShrink: 0,
          }}
        >
          <button
            onClick={onClose}
            className={styles.btnSecondary}
            style={{
              flex: 1,
              padding: "11px",
              borderRadius: 10,
              cursor: "pointer",
              fontWeight: 600,
              fontSize: 13,
              background: THEME.surface,
              color: THEME.textMuted,
              border: `1.5px solid ${THEME.border}`,
            }}
          >
            Cancel
          </button>
          <button
            onClick={onSubmit}
            className={styles.btnPrimary}
            style={{
              flex: 2,
              padding: "11px",
              borderRadius: 10,
              border: "none",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: 13,
              boxShadow: "0 4px 14px rgba(99,102,241,0.28)",
            }}
          >
            {submitLabel}
          </button>
        </div>
      </div>
    </div>,
    document.body
  )
}
