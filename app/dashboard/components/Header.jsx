"use client"
import styles from "../dashboard.module.css"

const TAB_TITLES = {
  dashboard: "Control Center",
  interviews: "Interview Queue",
  questions: "Question Bank",
}

const TAB_SUBTITLES = {
  dashboard: "Welcome back -- here's your hiring overview",
  interviews: "Manage and review all candidate sessions",
  questions: "Browse and create questions for your interviews",
}

export default function Header({
  activeTab,
  search,
  setSearch,
  onNewInterview,
  onAddQuestion,
  onExport,
  THEME,
}) {
  const title =
    TAB_TITLES[activeTab] ||
    activeTab.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())

  const subtitle =
    TAB_SUBTITLES[activeTab] || "Manage your interview platform"

  return (
    <header
      className={styles.header}
      style={{
        background: THEME.surface,
        borderBottom: `1.5px solid ${THEME.border}`,
      }}
    >
      {/* Left: title */}
      <div>
        <h2
          style={{
            fontSize: 20,
            fontWeight: 800,
            color: THEME.text,
            margin: 0,
            fontFamily: "'Syne', sans-serif",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          {title}
          {activeTab === "dashboard" && (
            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: THEME.success,
                background: THEME.successBg,
                padding: "4px 10px",
                borderRadius: 20,
                border: `1px solid ${THEME.successBorder}`,
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              <div
                style={{
                  width: 5,
                  height: 5,
                  background: THEME.success,
                  borderRadius: "50%",
                }}
                className={styles.skeleton /* reuse pulse animation */}
              />
              Live
            </span>
          )}
        </h2>
        <p style={{ fontSize: 13, color: THEME.textMuted, margin: "3px 0 0", fontWeight: 400 }}>
          {subtitle}
        </p>
      </div>

      {/* Right: search + actions */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {/* Search box */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            background: THEME.surface2,
            border: `1.5px solid ${THEME.border}`,
            borderRadius: THEME.radius,
            padding: "10px 16px",
            width: 260,
          }}
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 20 20"
            fill="none"
            stroke={THEME.textLight}
            strokeWidth="2"
            strokeLinecap="round"
          >
            <circle cx="8" cy="8" r="5" />
            <path d="M17 17l-4-4" />
          </svg>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className={styles.inputFocus}
            style={{
              background: "transparent",
              border: "none",
              outline: "none",
              fontSize: 13,
              color: THEME.text,
              width: "100%",
              fontFamily: "'Archivo', sans-serif",
            }}
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: THEME.textLight,
              }}
            >
              &#10005;
            </button>
          )}
        </div>

        {/* Export (interviews only) */}
        {activeTab === "interviews" && (
          <button
            onClick={onExport}
            className={styles.btnSecondary}
            title="Export to CSV (Ctrl+E)"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "11px 16px",
              borderRadius: THEME.radius,
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              background: THEME.surface,
              border: `1.5px solid ${THEME.border}`,
              color: THEME.textMuted,
            }}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Export
          </button>
        )}

        {/* Primary CTA */}
        {activeTab === "questions" ? (
          <button
            onClick={onAddQuestion}
            className={styles.btnPrimary}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "11px 20px",
              borderRadius: THEME.radius,
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              boxShadow: "0 4px 14px rgba(99,102,241,0.3)",
            }}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M10 4v12M4 10h12" />
            </svg>
            Add Question
          </button>
        ) : (
          <button
            onClick={onNewInterview}
            className={styles.btnPrimary}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "11px 20px",
              borderRadius: THEME.radius,
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              boxShadow: "0 4px 14px rgba(99,102,241,0.3)",
            }}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M10 4v12M4 10h12" />
            </svg>
            New Interview
          </button>
        )}
      </div>
    </header>
  )
}
