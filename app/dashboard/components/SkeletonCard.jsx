"use client"
import styles from "../dashboard.module.css"

/**
 * Placeholder skeleton shown while interview cards are loading.
 */
export default function SkeletonCard({ THEME }) {
  return (
    <div
      className={styles.skeleton}
      style={{
        background: THEME.surface,
        borderRadius: THEME.radiusLg,
        padding: "20px",
        border: `1px solid ${THEME.border}`,
      }}
    >
      <div style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
        <div
          style={{
            width: 44,
            height: 44,
            background: THEME.surface2,
            borderRadius: "12px",
          }}
        />
        <div style={{ flex: 1 }}>
          <div
            style={{
              height: 16,
              background: THEME.surface2,
              borderRadius: 4,
              marginBottom: 8,
              width: "60%",
            }}
          />
          <div
            style={{
              height: 12,
              background: THEME.surface2,
              borderRadius: 4,
              width: "40%",
            }}
          />
        </div>
      </div>
      <div
        style={{
          height: 12,
          background: THEME.surface2,
          borderRadius: 4,
          marginBottom: 8,
        }}
      />
      <div
        style={{
          height: 12,
          background: THEME.surface2,
          borderRadius: 4,
          width: "80%",
        }}
      />
    </div>
  )
}
