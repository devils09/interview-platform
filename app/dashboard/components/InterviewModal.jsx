"use client"
import { ROLE_CATEGORIES } from "../../../lib/roles"
import { fieldInputStyle, fieldLabelStyle } from "../utils"
import styles from "../dashboard.module.css"

/**
 * "New Interview" creation modal.
 */
export default function InterviewModal({
  isOpen,
  onClose,
  onCreate,
  creating,
  /* form state */
  candName,
  setCandName,
  candEmail,
  setCandEmail,
  scheduledAt,
  setScheduledAt,
  selCat,
  setSelCat,
  selRole,
  setSelRole,
  errors,
  setErrors,
  THEME,
}) {
  if (!isOpen) return null

  const currentCat = ROLE_CATEGORIES.find((c) => c.id === selCat)
  const S = {
    label: fieldLabelStyle(THEME),
    input: (err) => fieldInputStyle(THEME, err),
  }

  return (
    <div
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={styles.overlay}
      style={{ background: "rgba(30,27,75,0.35)" }}
    >
      <div
        className={styles.scaleIn}
        style={{
          background: THEME.surface,
          width: "100%",
          maxWidth: 580,
          borderRadius: 24,
          overflow: "hidden",
          boxShadow: THEME.shadowXl,
          border: `1.5px solid ${THEME.border}`,
          display: "flex",
          flexDirection: "column",
          maxHeight: "calc(100vh - 80px)",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "26px 34px",
            borderBottom: `1.5px solid ${THEME.border}`,
            background: THEME.surface2,
            position: "relative",
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 44,
                height: 44,
                background: "linear-gradient(135deg,#6366f1,#4338ca)",
                borderRadius: 14,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 20,
                boxShadow: "0 4px 14px rgba(99,102,241,0.35)",
              }}
            >
              &#128100;
            </div>
            <div>
              <h3
                style={{
                  fontSize: 19,
                  fontWeight: 800,
                  color: THEME.text,
                  margin: 0,
                  fontFamily: "'Syne', sans-serif",
                }}
              >
                New Interview
              </h3>
              <p style={{ fontSize: 13, color: THEME.textMuted, margin: "3px 0 0" }}>
                Configure a room for your candidate
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className={styles.btnSecondary}
            style={{
              position: "absolute",
              top: 26,
              right: 26,
              width: 34,
              height: 34,
              borderRadius: 9,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 15,
              color: THEME.textMuted,
              background: THEME.surface,
              border: `1.5px solid ${THEME.border}`,
            }}
          >
            &#10005;
          </button>
        </div>

        {/* Scrollable body */}
        <div
          style={{
            padding: "26px 34px",
            overflowY: "auto",
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 22,
          }}
        >
          {/* Candidate name */}
          <div>
            <label style={S.label}>
              Candidate Name <span style={{ color: THEME.danger }}>*</span>
            </label>
            <input
              className={styles.inputFocus}
              value={candName}
              onChange={(e) => {
                setCandName(e.target.value)
                setErrors((p) => ({ ...p, name: false }))
              }}
              placeholder="e.g. Rahul Mehta"
              autoFocus
              style={S.input(errors.name)}
            />
            {errors.name && (
              <p style={{ fontSize: 12, color: THEME.danger, marginTop: 6, marginBottom: 0, fontWeight: 500 }}>
                This field is required
              </p>
            )}
          </div>

          {/* Candidate email */}
          <div>
            <label style={{ ...S.label, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span>Candidate Email</span>
              <span
                style={{
                  color: THEME.textLight,
                  fontWeight: 500,
                  fontSize: 10,
                  textTransform: "none",
                  letterSpacing: 0,
                  background: THEME.surface,
                  padding: "3px 8px",
                  borderRadius: 6,
                  border: `1px solid ${THEME.border}`,
                }}
              >
                Optional -- sends invite
              </span>
            </label>
            <input
              className={styles.inputFocus}
              value={candEmail}
              onChange={(e) => setCandEmail(e.target.value)}
              placeholder="e.g. rahul@example.com"
              type="email"
              style={S.input(false)}
            />
          </div>

          {/* Scheduled time */}
          <div>
            <label style={{ ...S.label, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span>Scheduled Time</span>
              <span
                style={{
                  color: candEmail.trim() ? THEME.primary : THEME.textLight,
                  fontWeight: 500,
                  fontSize: 10,
                  textTransform: "none",
                  letterSpacing: 0,
                  background: candEmail.trim() ? THEME.primaryLight : THEME.surface,
                  padding: "3px 8px",
                  borderRadius: 6,
                  border: `1px solid ${candEmail.trim() ? THEME.primaryMid : THEME.border}`,
                }}
              >
                {candEmail.trim() ? "Required for Invite" : "Optional"}
              </span>
            </label>
            <input
              className={styles.inputFocus}
              value={scheduledAt}
              onChange={(e) => {
                setScheduledAt(e.target.value)
                setErrors((p) => ({ ...p, scheduledAt: false }))
              }}
              type="datetime-local"
              style={S.input(errors.scheduledAt)}
            />
            {errors.scheduledAt && (
              <p style={{ fontSize: 12, color: THEME.danger, marginTop: 6, marginBottom: 0, fontWeight: 500 }}>
                Scheduled time is required to send an email invite
              </p>
            )}
          </div>

          {/* Department */}
          <div>
            <label style={S.label}>
              Department <span style={{ color: THEME.danger }}>*</span>
            </label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(88px, 1fr))", gap: 10 }}>
              {ROLE_CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    setSelCat(c.id)
                    setSelRole("")
                    setErrors((p) => ({ ...p, role: false }))
                  }}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 9,
                    padding: "14px 8px",
                    borderRadius: THEME.radiusSm,
                    border: `1.5px solid ${selCat === c.id ? THEME.primary : THEME.border}`,
                    background: selCat === c.id ? THEME.primaryLight : THEME.surface2,
                    cursor: "pointer",
                    transition: "all 0.2s",
                    boxShadow: selCat === c.id ? "0 2px 8px rgba(99,102,241,0.15)" : "none",
                  }}
                >
                  <span style={{ fontSize: 24 }}>{c.icon}</span>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      color: selCat === c.id ? THEME.primary : THEME.textMuted,
                      textAlign: "center",
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                    }}
                  >
                    {c.label.split(" ")[0]}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Job role */}
          {selCat && (
            <div
              className={styles.fadeIn}
              style={{
                background: THEME.surface2,
                padding: 16,
                borderRadius: THEME.radiusSm,
                border: `1.5px solid ${THEME.border}`,
              }}
            >
              <label style={S.label}>
                Job Role <span style={{ color: THEME.danger }}>*</span>
              </label>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))",
                  gap: 8,
                  maxHeight: 175,
                  overflowY: "auto",
                }}
              >
                {currentCat?.roles.map((role) => (
                  <button
                    key={role}
                    onClick={() => {
                      setSelRole(role)
                      setErrors((p) => ({ ...p, role: false }))
                    }}
                    style={{
                      padding: "10px 14px",
                      borderRadius: THEME.radiusSm,
                      border: `1.5px solid ${selRole === role ? THEME.primary : THEME.border}`,
                      background: selRole === role ? THEME.primaryLight : THEME.surface,
                      textAlign: "left",
                      fontSize: 13,
                      fontWeight: 500,
                      color: selRole === role ? THEME.primary : THEME.textMuted,
                      cursor: "pointer",
                      transition: "all 0.18s",
                      fontFamily: "'Archivo', sans-serif",
                    }}
                  >
                    {role}
                  </button>
                ))}
              </div>
              {errors.role && (
                <p style={{ fontSize: 12, color: THEME.danger, marginTop: 10, marginBottom: 0, fontWeight: 500 }}>
                  Please select a role
                </p>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          style={{
            padding: "18px 34px",
            borderTop: `1.5px solid ${THEME.border}`,
            display: "flex",
            gap: 12,
            background: THEME.surface2,
            flexShrink: 0,
          }}
        >
          <button
            onClick={onClose}
            className={styles.btnSecondary}
            style={{
              flex: 1,
              padding: "12px 0",
              borderRadius: THEME.radiusSm,
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              background: THEME.surface,
              border: `1.5px solid ${THEME.border}`,
              color: THEME.textMuted,
            }}
          >
            Cancel
          </button>
          <button
            onClick={onCreate}
            disabled={creating}
            className={styles.btnPrimary}
            style={{
              flex: 2,
              padding: "12px 0",
              border: "none",
              borderRadius: THEME.radiusSm,
              fontSize: 13,
              fontWeight: 600,
              cursor: creating ? "not-allowed" : "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            {creating ? (
              <>
                <div
                  className={styles.spinner}
                  style={{
                    width: 14,
                    height: 14,
                    border: "2px solid rgba(255,255,255,0.4)",
                    borderTop: "2px solid #fff",
                  }}
                />
                Setting up...
              </>
            ) : candEmail ? (
              "Create & Send Invite"
            ) : (
              "Create Interview Room"
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
