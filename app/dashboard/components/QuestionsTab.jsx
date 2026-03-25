"use client"
import { useState, useEffect } from "react"
import { toast } from "react-hot-toast"
import { ROLE_CATEGORIES } from "../../../lib/roles"
import { useLocalStorage, useDebounce } from "../hooks"
import QuestionModal from "./QuestionModal"
import QuestionFormFields from "./QuestionFormFields"
import styles from "../dashboard.module.css"

const DEFAULT_BANK = {
  tech: [
    { id: 1, title: "Two Sum", desc: "Find two numbers that add to a target sum.", diff: "Easy", tags: ["arrays", "hash-map"] },
    { id: 2, title: "LRU Cache", desc: "Design an LRU cache with O(1) get and put.", diff: "Hard", tags: ["design", "linked-list"] },
    { id: 3, title: "Binary Search", desc: "Implement binary search on a sorted array.", diff: "Easy", tags: ["arrays", "search"] },
  ],
  finance: [
    { id: 6, title: "P&L Statement", desc: "Prepare a full P&L from given revenue and cost data.", diff: "Medium", tags: ["accounting", "p&l"] },
  ],
  design: [
    { id: 9, title: "Redesign Onboarding", desc: "Improve mobile app onboarding for higher conversion.", diff: "Medium", tags: ["ux", "mobile"] },
  ],
  management: [
    { id: 11, title: "Feature Prioritization", desc: "5 features, 2 sprints -- how do you prioritize?", diff: "Medium", tags: ["product", "prioritization"] },
  ],
  sales: [
    { id: 13, title: "B2B Cold Outreach", desc: "Design a cold email campaign targeting CTOs.", diff: "Medium", tags: ["email", "b2b"] },
  ],
}

export default function QuestionsTab({ THEME }) {
  const [dept, setDept] = useLocalStorage("questions_dept", "tech")
  const [bank, setBank] = useState({})
  const [showAdd, setShowAdd] = useState(false)
  const [showEdit, setShowEdit] = useState(false)
  const [editingQuestion, setEditingQuestion] = useState(null)
  const [newQ, setNewQ] = useState({ title: "", desc: "", diff: "Medium", tags: "" })
  const [searchQuestion, setSearchQuestion] = useState("")
  const debouncedSearch = useDebounce(searchQuestion, 300)

  /* Load bank from localStorage + defaults */
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("iv-questions") || "{}")
    const merged = { ...DEFAULT_BANK }
    Object.keys(saved).forEach((k) => {
      merged[k] = [...(merged[k] || []), ...saved[k]]
    })
    setBank(merged)
  }, [])

  /* Listen for header "Add Question" button */
  useEffect(() => {
    const handler = () => setShowAdd(true)
    window.addEventListener("open-add-question", handler)
    return () => window.removeEventListener("open-add-question", handler)
  }, [])

  const resetForm = () => setNewQ({ title: "", desc: "", diff: "Medium", tags: "" })

  const add = () => {
    if (!newQ.title.trim()) return
    const q = {
      ...newQ,
      id: Date.now(),
      tags: newQ.tags.split(",").map((t) => t.trim()).filter(Boolean),
    }
    const saved = JSON.parse(localStorage.getItem("iv-questions") || "{}")
    saved[dept] = [...(saved[dept] || []), q]
    localStorage.setItem("iv-questions", JSON.stringify(saved))
    setBank((prev) => ({ ...prev, [dept]: [...(prev[dept] || []), q] }))
    resetForm()
    setShowAdd(false)
    toast.success("Question added to bank!")
  }

  const openEdit = (question) => {
    setEditingQuestion(question)
    setNewQ({ title: question.title, desc: question.desc, diff: question.diff, tags: question.tags.join(", ") })
    setShowEdit(true)
  }

  const updateQuestion = () => {
    if (!newQ.title.trim()) return
    const updatedQ = { ...newQ, tags: newQ.tags.split(",").map((t) => t.trim()).filter(Boolean) }
    const saved = JSON.parse(localStorage.getItem("iv-questions") || "{}")
    if (saved[dept]) {
      saved[dept] = saved[dept].map((q) => (q.id === editingQuestion.id ? { ...q, ...updatedQ } : q))
      localStorage.setItem("iv-questions", JSON.stringify(saved))
    }
    setBank((prev) => ({
      ...prev,
      [dept]: prev[dept].map((q) => (q.id === editingQuestion.id ? { ...q, ...updatedQ } : q)),
    }))
    resetForm()
    setEditingQuestion(null)
    setShowEdit(false)
    toast.success("Question updated!")
  }

  const deleteQuestion = (questionId) => {
    const saved = JSON.parse(localStorage.getItem("iv-questions") || "{}")
    if (saved[dept]) {
      saved[dept] = saved[dept].filter((q) => q.id !== questionId)
      localStorage.setItem("iv-questions", JSON.stringify(saved))
    }
    setBank((prev) => ({ ...prev, [dept]: prev[dept].filter((q) => q.id !== questionId) }))
    toast.success("Question deleted!")
  }

  const diffColor = (d) => (d === "Easy" ? THEME.success : d === "Medium" ? THEME.warning : THEME.danger)
  const diffBg = (d) => (d === "Easy" ? THEME.successBg : d === "Medium" ? THEME.warningBg : THEME.dangerBg)
  const diffBorder = (d) => (d === "Easy" ? THEME.successBorder : d === "Medium" ? THEME.warningBorder : THEME.dangerBorder)

  let shown = bank[dept] || []
  if (debouncedSearch.trim()) {
    const q = debouncedSearch.toLowerCase()
    shown = shown.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
    )
  }

  return (
    <div className={styles.fadeIn}>
      {/* Add modal */}
      {showAdd && (
        <QuestionModal
          THEME={THEME}
          title={`New ${dept.toUpperCase()} Question`}
          onClose={() => { setShowAdd(false); resetForm() }}
          onSubmit={add}
          submitLabel="&#10022; Save Question"
        >
          <QuestionFormFields THEME={THEME} newQ={newQ} setNewQ={setNewQ} />
        </QuestionModal>
      )}

      {/* Edit modal */}
      {showEdit && (
        <QuestionModal
          THEME={THEME}
          title={`Edit ${dept.toUpperCase()} Question`}
          onClose={() => { setShowEdit(false); setEditingQuestion(null); resetForm() }}
          onSubmit={updateQuestion}
          submitLabel="&#10003; Update Question"
        >
          <QuestionFormFields THEME={THEME} newQ={newQ} setNewQ={setNewQ} />
        </QuestionModal>
      )}

      {/* Department pills + search */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 22,
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {ROLE_CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setDept(c.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                padding: "8px 16px",
                borderRadius: 9999,
                border: `1.5px solid ${dept === c.id ? THEME.primary : THEME.border}`,
                background: dept === c.id ? THEME.primaryLight : THEME.surface,
                color: dept === c.id ? THEME.primary : THEME.textMuted,
                fontSize: 13,
                fontWeight: dept === c.id ? 600 : 500,
                cursor: "pointer",
                transition: "all 0.18s",
                fontFamily: "'Archivo', sans-serif",
                boxShadow: dept === c.id ? "0 2px 8px rgba(99,102,241,0.12)" : "none",
              }}
            >
              <span>{c.icon}</span> {c.label.split(" ")[0]}
            </button>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            background: THEME.surface2,
            border: `1.5px solid ${THEME.border}`,
            borderRadius: THEME.radius,
            padding: "10px 16px",
            width: 240,
          }}
        >
          <svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke={THEME.textLight} strokeWidth="2" strokeLinecap="round">
            <circle cx="8" cy="8" r="5" />
            <path d="M17 17l-4-4" />
          </svg>
          <input
            value={searchQuestion}
            onChange={(e) => setSearchQuestion(e.target.value)}
            placeholder="Search questions..."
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
          {searchQuestion && (
            <button
              onClick={() => setSearchQuestion("")}
              style={{ background: "none", border: "none", cursor: "pointer", color: THEME.textLight, fontSize: 12 }}
            >
              &#10005;
            </button>
          )}
        </div>
      </div>

      {/* Question cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
        {shown.map((q, i) => (
          <div
            key={q.id}
            className={styles.cardHover}
            style={{
              padding: 22,
              borderRadius: THEME.radiusLg,
              border: `1.5px solid ${THEME.border}`,
              background: THEME.surface,
              boxShadow: THEME.shadow,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  color: diffColor(q.diff),
                  background: diffBg(q.diff),
                  padding: "4px 10px",
                  borderRadius: 6,
                  border: `1px solid ${diffBorder(q.diff)}`,
                }}
              >
                {q.diff}
              </span>
              <div style={{ display: "flex", gap: 6 }}>
                <button
                  onClick={() => openEdit(q)}
                  title="Edit question"
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 8,
                    border: `1.5px solid ${THEME.border}`,
                    background: "transparent",
                    color: THEME.textLight,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "all 0.2s",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.background = THEME.primaryLight
                    e.currentTarget.style.borderColor = THEME.primary
                    e.currentTarget.style.color = THEME.primary
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.background = "transparent"
                    e.currentTarget.style.borderColor = THEME.border
                    e.currentTarget.style.color = THEME.textLight
                  }}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                  </svg>
                </button>
                <button
                  onClick={() => deleteQuestion(q.id)}
                  title="Delete question"
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 8,
                    border: `1.5px solid ${THEME.border}`,
                    background: "transparent",
                    color: THEME.textLight,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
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
                    e.currentTarget.style.color = THEME.textLight
                  }}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  </svg>
                </button>
              </div>
            </div>

            <h3 style={{ fontSize: 16, fontWeight: 700, margin: "0 0 7px", color: THEME.text, fontFamily: "'Syne', sans-serif" }}>
              {q.title}
            </h3>
            <p style={{ fontSize: 13, color: THEME.textMuted, margin: "0 0 14px", lineHeight: 1.6 }}>
              {q.desc}
            </p>

            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {q.tags.map((t) => (
                <span
                  key={t}
                  style={{
                    fontSize: 10,
                    fontWeight: 600,
                    color: THEME.primary,
                    background: THEME.primaryLight,
                    padding: "3px 8px",
                    borderRadius: 5,
                    border: `1px solid ${THEME.primaryMid}`,
                  }}
                >
                  #{t}
                </span>
              ))}
            </div>
          </div>
        ))}

        {shown.length === 0 && (
          <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "70px 0" }}>
            <div style={{ fontSize: 40, marginBottom: 12, opacity: 0.3 }}>&#128237;</div>
            <p style={{ fontSize: 15, fontWeight: 600, color: THEME.text, marginBottom: 5 }}>
              {debouncedSearch ? "No questions match your search" : "No questions yet"}
            </p>
            <p style={{ fontSize: 13, color: THEME.textMuted }}>
              {debouncedSearch ? "Try different keywords" : "Add your first question for this department."}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
