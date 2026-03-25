"use client"
import { useRouter } from "next/navigation"
import { ROLE_CATEGORIES } from "../../../lib/roles"
import { pillStyle } from "../utils"
import styles from "../dashboard.module.css"

export default function DashboardTab({
  user,
  interviews,
  listLoading,
  total,
  scheduled,
  completed,
  avgScore,
  setActiveTab,
  setShowModal,
  THEME,
}) {
  const router = useRouter()
  const cat = (id) => ROLE_CATEGORIES.find((c) => c.id === id) || {}

  const stats = [
    {
      label: "Total Pipeline",
      value: total,
      color: THEME.primary,
      icon: "\u25C8",
      trend: "All time",
      pct: 100,
      gradient: "linear-gradient(135deg,#6366f1,#4338ca)",
      glow: "rgba(99,102,241,0.15)",
    },
    {
      label: "Active Rounds",
      value: scheduled,
      color: THEME.warning,
      icon: "\u25CE",
      trend: "Pending",
      pct: total ? Math.round((scheduled / total) * 100) : 0,
      gradient: "linear-gradient(135deg,#fbbf24,#d97706)",
      glow: "rgba(251,191,36,0.15)",
    },
    {
      label: "Evaluated",
      value: completed,
      color: THEME.success,
      icon: "\u2713",
      trend: "Completed",
      pct: total ? Math.round((completed / total) * 100) : 0,
      gradient: "linear-gradient(135deg,#10b981,#059669)",
      glow: "rgba(16,185,129,0.15)",
    },
    {
      label: "Avg Score",
      value: avgScore,
      color: "#7c3aed",
      icon: "\u2605",
      trend: "/ 10 avg",
      pct: avgScore !== "\u2014" ? Math.round(parseFloat(avgScore) * 10) : 0,
      gradient: "linear-gradient(135deg,#a78bfa,#7c3aed)",
      glow: "rgba(124,58,237,0.15)",
    },
  ]

  return (
    <div className={styles.fadeIn}>
      {/* Hero banner */}
      <div
        style={{
          background:
            "linear-gradient(135deg,#6366f1 0%,#4338ca 60%,#3730a3 100%)",
          borderRadius: THEME.radiusLg,
          padding: "32px 40px",
          marginBottom: 24,
          position: "relative",
          overflow: "hidden",
          boxShadow: "0 8px 32px rgba(99,102,241,0.3)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -40,
            right: 40,
            width: 160,
            height: 160,
            background: "rgba(255,255,255,0.08)",
            borderRadius: "50%",
            filter: "blur(30px)",
            pointerEvents: "none",
          }}
        />
        <div style={{ position: "relative", zIndex: 1 }}>
          <p
            style={{
              fontSize: 12,
              color: "rgba(199,210,254,0.85)",
              marginBottom: 6,
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
            }}
          >
            Welcome back
          </p>
          <h1
            style={{
              fontSize: 32,
              fontWeight: 800,
              margin: 0,
              lineHeight: 1.15,
              color: "#fff",
              fontFamily: "'Syne', sans-serif",
            }}
          >
            {user?.name?.split(" ")[0]}
          </h1>
          <p
            style={{
              fontSize: 15,
              color: "rgba(224,231,255,0.85)",
              margin: "10px 0 0",
              fontWeight: 400,
            }}
          >
            Ready to find your next great hire?
          </p>
        </div>
      </div>

      {/* Stat cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: 16,
          marginBottom: 24,
        }}
      >
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={styles.cardHover}
            style={{
              background: THEME.surface,
              borderRadius: THEME.radiusLg,
              padding: "22px 20px",
              border: `1.5px solid ${THEME.border}`,
              position: "relative",
              overflow: "hidden",
              boxShadow: THEME.shadow,
              animationDelay: `${i * 0.07}s`,
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 3,
                background: s.gradient,
                borderRadius: "20px 20px 0 0",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: -24,
                right: -24,
                width: 80,
                height: 80,
                background: s.glow,
                borderRadius: "50%",
                filter: "blur(20px)",
                pointerEvents: "none",
              }}
            />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 14,
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: THEME.textMuted,
                  textTransform: "uppercase",
                  letterSpacing: "0.09em",
                }}
              >
                {s.label}
              </span>
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 9,
                  background: `${s.color}14`,
                  border: `1px solid ${s.color}22`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 14,
                  color: s.color,
                  fontWeight: 700,
                }}
              >
                {s.icon}
              </div>
            </div>
            <div
              style={{
                fontSize: 36,
                fontWeight: 800,
                color: THEME.text,
                lineHeight: 1,
                fontFamily: "'Syne', sans-serif",
              }}
            >
              {s.value || 0}
            </div>
            <p style={{ fontSize: 12, color: s.color, margin: "6px 0 0", fontWeight: 600 }}>
              {s.trend}
            </p>
            <div className={styles.progBar} style={{ background: THEME.border }}>
              <div
                className={styles.progFill}
                style={{ background: s.gradient, "--w": `${s.pct}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Recent activity */}
      <div
        style={{
          background: THEME.surface,
          borderRadius: THEME.radiusLg,
          border: `1.5px solid ${THEME.border}`,
          overflow: "hidden",
          boxShadow: THEME.shadow,
        }}
      >
        <div
          style={{
            padding: "18px 26px",
            borderBottom: `1.5px solid ${THEME.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: THEME.surface2,
          }}
        >
          <div>
            <h3
              style={{
                fontSize: 15,
                fontWeight: 700,
                color: THEME.text,
                margin: 0,
                fontFamily: "'Syne', sans-serif",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              Recent Activity
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: THEME.textMuted,
                  background: THEME.surface,
                  padding: "3px 8px",
                  borderRadius: 6,
                  border: `1px solid ${THEME.border}`,
                }}
              >
                Last 5
              </span>
            </h3>
            <p style={{ fontSize: 12, color: THEME.textMuted, margin: "3px 0 0" }}>
              Latest sessions in your pipeline
            </p>
          </div>
          <button
            onClick={() => setActiveTab("interviews")}
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: THEME.primary,
              background: THEME.primaryLight,
              border: `1px solid ${THEME.primaryMid}`,
              padding: "8px 16px",
              borderRadius: THEME.radiusSm,
              cursor: "pointer",
              transition: "all 0.2s",
              fontFamily: "'Archivo', sans-serif",
            }}
          >
            View all &rarr;
          </button>
        </div>

        {listLoading ? (
          <div style={{ padding: 60, display: "flex", justifyContent: "center" }}>
            <div
              className={styles.spinner}
              style={{
                width: 30,
                height: 30,
                border: `3px solid ${THEME.border}`,
                borderTop: `3px solid ${THEME.primary}`,
              }}
            />
          </div>
        ) : interviews.slice(0, 5).length === 0 ? (
          <div style={{ padding: "70px 24px", textAlign: "center" }}>
            <div style={{ fontSize: 48, marginBottom: 14, opacity: 0.3 }}>&#128237;</div>
            <h3 style={{ fontSize: 17, fontWeight: 700, color: THEME.text, marginBottom: 8 }}>
              No interviews yet
            </h3>
            <p style={{ fontSize: 13, color: THEME.textMuted, marginBottom: 22 }}>
              Get started by setting up your first candidate.
            </p>
            <button
              onClick={() => setShowModal(true)}
              className={styles.btnPrimary}
              style={{
                padding: "11px 24px",
                border: "none",
                borderRadius: THEME.radius,
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              &#10022; Create First Interview
            </button>
          </div>
        ) : (
          interviews.slice(0, 5).map((iv, index) => (
            <div
              key={iv.id}
              className={styles.rowHover}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "15px 26px",
                borderBottom: `1px solid ${THEME.border}`,
                cursor: "pointer",
                transition: "background 0.18s",
              }}
              onClick={() => router.push(`/room/${iv.roomId}`)}
            >
              <div
                style={{
                  width: 42,
                  height: 42,
                  background: THEME.primaryLight,
                  borderRadius: 11,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 19,
                  border: `1px solid ${THEME.primaryMid}`,
                  flexShrink: 0,
                }}
              >
                {cat(iv.category).icon || "\uD83D\uDCBC"}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <h4
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: THEME.text,
                    margin: "0 0 2px",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {iv.candidateName}
                </h4>
                <p style={{ fontSize: 12, color: THEME.textMuted, margin: 0 }}>
                  {iv.jobRole}
                </p>
              </div>
              <span style={pillStyle(iv.status, THEME)}>{iv.status}</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 20 20"
                fill="none"
                stroke={THEME.textLight}
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M5 10h10M12 7l3 3-3 3" />
              </svg>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
