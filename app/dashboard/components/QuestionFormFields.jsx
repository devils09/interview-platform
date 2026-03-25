"use client"

/**
 * Shared form fields used by both "Add" and "Edit" question modals.
 */
export default function QuestionFormFields({ THEME, newQ, setNewQ }) {
  const inputStyle = {
    width: "100%",
    padding: "10px 12px",
    background: THEME.bg,
    border: `1px solid ${THEME.border}`,
    borderRadius: 6,
    outline: "none",
    color: THEME.text,
    fontSize: 14,
    transition: "all 0.2s",
    boxSizing: "border-box",
    fontFamily: "'Archivo', sans-serif",
  }

  const labelStyle = {
    fontSize: 13,
    fontWeight: 600,
    color: THEME.text,
    marginBottom: 6,
    display: "block",
  }

  const focusIn = (e) => {
    e.currentTarget.style.borderColor = THEME.primary
    e.currentTarget.style.boxShadow = `0 0 0 3px ${THEME.primaryLight}`
  }
  const focusOut = (e) => {
    e.currentTarget.style.borderColor = THEME.border
    e.currentTarget.style.boxShadow = "none"
  }

  return (
    <>
      <div>
        <label style={labelStyle}>Title</label>
        <input
          value={newQ.title}
          onChange={(e) => setNewQ((p) => ({ ...p, title: e.target.value }))}
          placeholder="Enter question title"
          style={inputStyle}
          onFocus={focusIn}
          onBlur={focusOut}
        />
      </div>

      <div>
        <label style={labelStyle}>Description</label>
        <textarea
          value={newQ.desc}
          onChange={(e) => setNewQ((p) => ({ ...p, desc: e.target.value }))}
          placeholder="Enter question description"
          rows={3}
          style={{ ...inputStyle, resize: "none" }}
          onFocus={focusIn}
          onBlur={focusOut}
        />
      </div>

      <div>
        <label style={labelStyle}>Difficulty</label>
        <div style={{ display: "flex", gap: 6 }}>
          {["Easy", "Medium", "Hard"].map((d) => (
            <button
              key={d}
              onClick={() => setNewQ((p) => ({ ...p, diff: d }))}
              style={{
                flex: 1,
                padding: "9px",
                borderRadius: 6,
                border: `1.5px solid ${newQ.diff === d ? THEME.primary : THEME.border}`,
                background: newQ.diff === d ? THEME.primary : THEME.surface2,
                color: newQ.diff === d ? "#fff" : THEME.textMuted,
                fontWeight: 600,
                fontSize: 13,
                cursor: "pointer",
                transition: "all 0.2s",
                fontFamily: "'Archivo', sans-serif",
              }}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label style={labelStyle}>
          Tags{" "}
          <span style={{ fontWeight: 400, color: THEME.textLight, fontSize: 12 }}>
            (comma separated)
          </span>
        </label>
        <input
          value={newQ.tags}
          onChange={(e) => setNewQ((p) => ({ ...p, tags: e.target.value }))}
          placeholder="e.g. arrays, hash-map, dynamic-programming"
          style={inputStyle}
          onFocus={focusIn}
          onBlur={focusOut}
        />
      </div>
    </>
  )
}
