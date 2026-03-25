"use client"
import { createPortal } from "react-dom"
import styles from "../dashboard.module.css"

/**
 * A confirmation dialog rendered via a portal.
 * Used for delete confirmations, bulk actions, etc.
 */
export default function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = "Confirm",
  danger = false,
  THEME,
}) {
  if (!isOpen) return null

  return createPortal(
    <div className={styles.confirmOverlay}>
      <div
        className={styles.scaleIn}
        style={{
          background: THEME.surface,
          borderRadius: "16px",
          padding: "24px",
          maxWidth: "400px",
          width: "90%",
          boxShadow: THEME.shadowXl,
          border: `1.5px solid ${THEME.border}`,
        }}
      >
        <h3
          style={{
            margin: "0 0 12px",
            fontSize: "18px",
            fontWeight: 700,
            color: THEME.text,
          }}
        >
          {title}
        </h3>
        <p
          style={{
            margin: "0 0 24px",
            color: THEME.textMuted,
            lineHeight: 1.5,
            fontSize: 14,
          }}
        >
          {message}
        </p>
        <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
          <button
            onClick={onClose}
            className={styles.btnSecondary}
            style={{
              padding: "10px 20px",
              borderRadius: "8px",
              border: `1px solid ${THEME.border}`,
              background: THEME.surface2,
              cursor: "pointer",
              fontWeight: 600,
              color: THEME.textMuted,
            }}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            style={{
              padding: "10px 20px",
              borderRadius: "8px",
              border: "none",
              background: danger ? THEME.danger : THEME.primary,
              color: "#fff",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>,
    document.body
  )
}
