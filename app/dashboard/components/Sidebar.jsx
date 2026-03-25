"use client"
import Link from "next/link"
import styles from "../dashboard.module.css"

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: "\u2B21" },
  { id: "interviews", label: "Interviews", icon: "\u25C8" },
  { id: "questions", label: "Questions Bank", icon: "\u25C9" },
  { id: "analytics", label: "Analytics", icon: "\u25CE" },
  { id: "team", label: "Team", icon: "\u2B1F" },
  { id: "settings", label: "Settings", icon: "\u25CC" },
]

export default function Sidebar({ activeTab, setActiveTab, user, onLogout, THEME }) {
  const initials =
    user?.name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "U"

  return (
    <aside
      className={styles.sidebar}
      style={{
        background: THEME.surface,
        borderRight: `1.5px solid ${THEME.border}`,
      }}
    >
      {/* Logo */}
      <div
        className={styles.sidebarLogo}
        style={{ borderBottom: `1.5px solid ${THEME.border}` }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 40,
              height: 40,
              background: "linear-gradient(135deg,#6366f1 0%,#4338ca 100%)",
              borderRadius: 12,
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 4px 14px rgba(99,102,241,0.35)",
            }}
          >
            <svg
              width="20"
              height="20"
              fill="none"
              viewBox="0 0 24 24"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3M3 16v3a2 2 0 002 2h3m8 0h3a2 2 0 002-2v-3" />
              <path d="M9 12l2 2 4-4" />
            </svg>
          </div>
          <div>
            <span
              style={{
                fontSize: 18,
                fontWeight: 800,
                color: THEME.text,
                fontFamily: "'Syne', sans-serif",
                letterSpacing: "-0.4px",
                display: "block",
                lineHeight: 1,
              }}
            >
              Inter<span style={{ color: THEME.primary }}>View</span>
            </span>
            <span
              style={{
                fontSize: 10,
                color: THEME.textLight,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.12em",
              }}
            >
              Hiring Platform
            </span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className={styles.sidebarNav}>
        <p className={styles.navLabel} style={{ color: THEME.textLight }}>
          Menu
        </p>
        {NAV_ITEMS.map((item) => {
          const active = activeTab === item.id
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`${styles.navBtn} ${active ? styles.navBtnActive : ""}`}
              style={{
                color: active ? THEME.primary : THEME.textMuted,
                background: active ? THEME.primaryLight : "transparent",
                borderColor: active ? THEME.primaryMid : "transparent",
              }}
            >
              <span
                className={styles.navIcon}
                style={{
                  background: active ? THEME.primaryMid : "transparent",
                  color: active ? THEME.primaryDark : "inherit",
                }}
              >
                {item.icon}
              </span>
              <span style={{ flex: 1 }}>{item.label}</span>
              {active && (
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: THEME.primary,
                  }}
                />
              )}
            </button>
          )
        })}
      </nav>

      {/* User card */}
      <div
        className={styles.sidebarUser}
        style={{ padding: "14px 12px 20px", borderTop: `1.5px solid ${THEME.border}` }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 11,
            padding: "12px 14px",
            background: THEME.surface2,
            borderRadius: THEME.radius,
            border: `1.5px solid ${THEME.border}`,
            marginBottom: 12,
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              background: "linear-gradient(135deg,#6366f1,#a78bfa)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 13,
              fontWeight: 700,
              color: "#fff",
              flexShrink: 0,
              position: "relative",
            }}
          >
            {initials}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                right: 0,
                width: 10,
                height: 10,
                background: THEME.success,
                borderRadius: "50%",
                border: `2px solid ${THEME.surface2}`,
              }}
            />
          </div>
          <div style={{ minWidth: 0, flex: 1 }}>
            <p
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: THEME.text,
                margin: 0,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {user?.name}
            </p>
            <p
              style={{
                fontSize: 11,
                color: THEME.textMuted,
                margin: "2px 0 0",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {user?.email}
            </p>
          </div>
          <span
            style={{
              fontSize: 10,
              fontWeight: 700,
              color: THEME.success,
              background: THEME.successBg,
              padding: "3px 7px",
              borderRadius: 6,
              border: `1px solid ${THEME.successBorder}`,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              flexShrink: 0,
            }}
          >
            Pro
          </span>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <Link
            href="/pricing"
            style={{
              flex: 1,
              padding: "10px 0",
              background: "linear-gradient(135deg,#6366f1,#4338ca)",
              borderRadius: THEME.radiusSm,
              fontSize: 12,
              fontWeight: 600,
              color: "#fff",
              textAlign: "center",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 5,
              boxShadow: "0 3px 10px rgba(99,102,241,0.3)",
              transition: "all 0.2s",
            }}
          >
            &#10022; Upgrade
          </Link>
          <button
            onClick={onLogout}
            className={styles.btnSecondary}
            style={{
              flex: 1,
              padding: "10px 0",
              borderRadius: THEME.radiusSm,
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 5,
              background: THEME.surface,
              border: `1.5px solid ${THEME.border}`,
              color: THEME.textMuted,
            }}
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Sign out
          </button>
        </div>
      </div>
    </aside>
  )
}
