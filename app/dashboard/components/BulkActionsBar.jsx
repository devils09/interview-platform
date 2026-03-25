"use client"
import styles from "../dashboard.module.css"

/**
 * Shown when one or more interview cards are selected.
 * Offers "Clear" and "Delete Selected" actions.
 */
export default function BulkActionsBar({
  count,
  onClear,
  onDelete,
  THEME,
}) {
  if (count === 0) return null

  return (
    <div
      className={styles.slideIn}
      style={{
        background: THEME.primaryLight,
        border: `1.5px solid ${THEME.primaryMid}`,
        borderRadius: THEME.radius,
        padding: "12px 16px",
        marginBottom: 16,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <span style={{ fontSize: 13, fontWeight: 600, color: THEME.primary }}>
        {count} selected
      </span>
      <div style={{ display: "flex", gap: 8 }}>
        <button
          onClick={onClear}
          className={styles.btnSecondary}
          style={{
            padding: "8px 16px",
            borderRadius: THEME.radiusSm,
            fontSize: 12,
            border: `1.5px solid ${THEME.border}`,
            background: THEME.surface,
            color: THEME.textMuted,
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          Clear
        </button>
        <button
          onClick={onDelete}
          className={styles.btnPrimary}
          style={{
            padding: "8px 16px",
            borderRadius: THEME.radiusSm,
            fontSize: 12,
            background: THEME.danger,
            color: "#fff",
            border: "none",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          Delete Selected
        </button>
      </div>
    </div>
  )
}
