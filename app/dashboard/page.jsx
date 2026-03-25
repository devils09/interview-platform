"use client"
import { useState, useEffect, useCallback, useMemo } from "react"
import { useRouter } from "next/navigation"
import { toast } from "react-hot-toast"
import { v4 as uuidv4 } from "uuid"

import { useAuth } from "../../context/AuthContext"
import { useTheme } from "../../context/ThemeContext"
import { useDebounce, useLocalStorage, useKeyboardShortcuts } from "./hooks"
import { buildTheme, formatDate, exportToCSV } from "./utils"

import {
  Sidebar,
  Header,
  DashboardTab,
  InterviewsTab,
  QuestionsTab,
  PlaceholderTab,
  InterviewModal,
  ConfirmDialog,
} from "./components"

import styles from "./dashboard.module.css"

// ── Items per page for the interviews list ──
const ITEMS_PER_PAGE = 10

export default function DashboardPage() {
  const { user, loading: authLoading, logout, saveInterview, getInterviews, deleteInterview } = useAuth()
  const { theme } = useTheme()
  const router = useRouter()

  // Derived theme token object (memoised)
  const THEME = useMemo(() => buildTheme(theme), [theme])

  // ── Persisted preferences ──
  const [sortBy, setSortBy] = useLocalStorage("interview_sort", "date_desc")
  const [viewMode, setViewMode] = useLocalStorage("interview_view", "grid")
  const [draftData, setDraftData] = useLocalStorage("interview_draft", null)

  // ── Core state ──
  const [interviews, setInterviews] = useState([])
  const [listLoading, setListLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("dashboard")
  const [filterStatus, setFilterStatus] = useState("all")
  const [search, setSearch] = useState("")
  const debouncedSearch = useDebounce(search, 300)

  // ── Selection & pagination ──
  const [selectedItems, setSelectedItems] = useState([])
  const [currentPage, setCurrentPage] = useState(1)

  // ── Delete confirmation ──
  const [showConfirmDelete, setShowConfirmDelete] = useState(false)
  const [itemToDelete, setItemToDelete] = useState(null)
  const [bulkDeleteConfirm, setBulkDeleteConfirm] = useState(false)

  // ── New-interview modal ──
  const [showModal, setShowModal] = useState(false)
  const [candName, setCandName] = useState("")
  const [candEmail, setCandEmail] = useState("")
  const [scheduledAt, setScheduledAt] = useState("")
  const [selCat, setSelCat] = useState("")
  const [selRole, setSelRole] = useState("")
  const [creating, setCreating] = useState(false)
  const [errors, setErrors] = useState({})

  // ── Auto-save draft ──
  useEffect(() => {
    if (showModal && (candName || candEmail || scheduledAt || selCat || selRole)) {
      const timeout = setTimeout(() => {
        setDraftData({ candName, candEmail, scheduledAt, selCat, selRole })
      }, 1000)
      return () => clearTimeout(timeout)
    }
  }, [candName, candEmail, scheduledAt, selCat, selRole, showModal, setDraftData])

  // Restore draft on modal open
  useEffect(() => {
    if (showModal && draftData && !candName) {
      const restore = confirm("You have unsaved draft data. Restore it?")
      if (restore) {
        setCandName(draftData.candName || "")
        setCandEmail(draftData.candEmail || "")
        setScheduledAt(draftData.scheduledAt || "")
        setSelCat(draftData.selCat || "")
        setSelRole(draftData.selRole || "")
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showModal])

  // ── Data loading ──
  const load = useCallback(async () => {
    setListLoading(true)
    try {
      const list = await getInterviews()
      setInterviews(list || [])
    } catch {
      toast.error("Failed to load interviews")
    } finally {
      setListLoading(false)
    }
  }, [getInterviews])

  useEffect(() => {
    if (!authLoading && user) load()
  }, [authLoading, user, load])

  useEffect(() => {
    const fn = () => { if (user) load() }
    window.addEventListener("focus", fn)
    return () => window.removeEventListener("focus", fn)
  }, [load, user])

  useEffect(() => {
    if (!authLoading && !user) router.replace("/login")
  }, [authLoading, user, router])

  // ── Filtering, sorting, pagination ──
  const filtered = useMemo(() => {
    let result = interviews
    if (filterStatus !== "all") result = result.filter((i) => i.status === filterStatus)
    if (debouncedSearch.trim()) {
      const q = debouncedSearch.toLowerCase()
      result = result.filter(
        (i) =>
          i.candidateName?.toLowerCase().includes(q) ||
          i.jobRole?.toLowerCase().includes(q) ||
          i.candidateEmail?.toLowerCase().includes(q)
      )
    }
    return [...result].sort((a, b) => {
      switch (sortBy) {
        case "date_desc": return (b.scheduledAt || b.createdAt) - (a.scheduledAt || a.createdAt)
        case "date_asc":  return (a.scheduledAt || a.createdAt) - (b.scheduledAt || b.createdAt)
        case "name_asc":  return (a.candidateName || "").localeCompare(b.candidateName || "")
        case "name_desc": return (b.candidateName || "").localeCompare(a.candidateName || "")
        case "score_desc": return (b.score || 0) - (a.score || 0)
        default: return 0
      }
    })
  }, [interviews, filterStatus, debouncedSearch, sortBy])

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const paginatedItems = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  // ── Aggregate stats ──
  const total = interviews.length
  const scheduled = interviews.filter((i) => i.status === "scheduled").length
  const completed = interviews.filter((i) => i.status === "completed").length
  const scored = interviews.filter((i) => i.score != null)
  const avgScore = scored.length
    ? (scored.reduce((a, b) => a + b.score, 0) / scored.length).toFixed(1)
    : "\u2014"

  // ── Selection helpers ──
  const toggleSelection = (id) =>
    setSelectedItems((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]))

  const selectAll = () => {
    if (selectedItems.length === paginatedItems.length) {
      setSelectedItems([])
    } else {
      setSelectedItems(paginatedItems.map((i) => i.id))
    }
  }

  // ── Export ──
  const handleExport = useCallback(() => {
    const source =
      selectedItems.length > 0
        ? interviews.filter((i) => selectedItems.includes(i.id))
        : filtered
    const rows = source.map((i) => ({
      Candidate: i.candidateName,
      Email: i.candidateEmail || "N/A",
      Role: i.jobRole,
      Status: i.status,
      Scheduled: formatDate(i.scheduledAt),
      Score: i.score || "N/A",
      Verdict: i.verdict || "N/A",
    }))
    exportToCSV(rows, "interviews")
    toast.success(`Exported ${rows.length} records`)
  }, [selectedItems, interviews, filtered])

  // ── Keyboard shortcuts ──
  const resetForm = () => {
    setCandName("")
    setCandEmail("")
    setScheduledAt("")
    setSelCat("")
    setSelRole("")
    setErrors({})
  }

  useKeyboardShortcuts({
    modalOpen: showModal,
    activeTab,
    closeModal: () => { setShowModal(false); resetForm() },
    openModal: () => setShowModal(true),
    onExport: handleExport,
  })

  // ── Delete handlers ──
  const del = (iv) => {
    setItemToDelete(iv)
    setShowConfirmDelete(true)
  }

  const confirmDelete = async () => {
    if (itemToDelete) {
      await deleteInterview(itemToDelete.id)
      await load()
      toast.success("Interview deleted")
      setShowConfirmDelete(false)
      setItemToDelete(null)
    }
  }

  const handleBulkDelete = async () => {
    for (const id of selectedItems) {
      await deleteInterview(id)
    }
    setSelectedItems([])
    await load()
    toast.success(`${selectedItems.length} interviews deleted`)
    setBulkDeleteConfirm(false)
  }

  // ── Copy room link ──
  const copyLink = (roomId) => {
    navigator.clipboard?.writeText(`${window.location.origin}/room/${roomId}`)
    toast.success("Room link copied!")
  }

  // ── Create interview ──
  const create = async () => {
    const e = {}
    if (!candName.trim()) e.name = true
    if (!selRole) e.role = true
    if (candEmail.trim() && !scheduledAt) e.scheduledAt = true
    setErrors(e)
    if (Object.keys(e).length) return

    setCreating(true)
    try {
      const roomId = uuidv4()
      const iv = {
        id: uuidv4(),
        roomId,
        candidateName: candName.trim(),
        candidateEmail: candEmail.trim() || null,
        jobRole: selRole,
        category: selCat,
        createdAt: Date.now(),
        scheduledAt: scheduledAt ? new Date(scheduledAt).getTime() : null,
        status: "scheduled",
      }
      await saveInterview(iv)

      if (candEmail.trim()) {
        try {
          await fetch("/api/invite", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              candidateEmail: candEmail.trim(),
              candidateName: candName.trim(),
              interviewerName: user?.name || "Your Interviewer",
              jobRole: selRole,
              roomId,
              scheduledAt: scheduledAt || null,
            }),
          })
        } catch (err) {
          console.error("Failed to send invite email:", err)
        }
      }

      await load()
      setShowModal(false)
      resetForm()
      setDraftData(null)
      navigator.clipboard?.writeText(`${window.location.origin}/room/${roomId}`)
      toast.success(candEmail ? `Invite sent to ${candEmail}` : "Room link copied to clipboard!")
      router.push(`/room/${roomId}`)
    } catch {
      toast.error("Failed to create interview")
    } finally {
      setCreating(false)
    }
  }

  // ── Auth gate ──
  if (authLoading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: THEME.bg,
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div
            className={styles.spinner}
            style={{
              width: 44,
              height: 44,
              border: `3px solid ${THEME.border}`,
              borderTop: `3px solid ${THEME.primary}`,
              margin: "0 auto 16px",
            }}
          />
          <p style={{ color: THEME.textMuted, fontSize: 14, fontFamily: "'Archivo', sans-serif" }}>
            Loading your workspace...
          </p>
        </div>
      </div>
    )
  }
  if (!user) return null

  // ── Render ──
  return (
    <>
      {/* Confirmation dialogs */}
      <ConfirmDialog
        isOpen={showConfirmDelete}
        onClose={() => setShowConfirmDelete(false)}
        onConfirm={confirmDelete}
        title="Delete Interview"
        message={`Are you sure you want to delete the interview with ${itemToDelete?.candidateName}? This action cannot be undone.`}
        confirmText="Delete"
        danger
        THEME={THEME}
      />
      <ConfirmDialog
        isOpen={bulkDeleteConfirm}
        onClose={() => setBulkDeleteConfirm(false)}
        onConfirm={handleBulkDelete}
        title="Bulk Delete"
        message={`Are you sure you want to delete ${selectedItems.length} selected interviews? This action cannot be undone.`}
        confirmText="Delete All"
        danger
        THEME={THEME}
      />

      {/* Interview creation modal */}
      <InterviewModal
        isOpen={showModal}
        onClose={() => { setShowModal(false); resetForm() }}
        onCreate={create}
        creating={creating}
        candName={candName}
        setCandName={setCandName}
        candEmail={candEmail}
        setCandEmail={setCandEmail}
        scheduledAt={scheduledAt}
        setScheduledAt={setScheduledAt}
        selCat={selCat}
        setSelCat={setSelCat}
        selRole={selRole}
        setSelRole={setSelRole}
        errors={errors}
        setErrors={setErrors}
        THEME={THEME}
      />

      <div
        className={styles.root}
        style={{
          background: THEME.bg,
          color: THEME.text,
          "--primary": THEME.primary,
          "--primary-dark": THEME.primaryDark,
          "--primary-mid": THEME.primaryMid,
          "--border": THEME.border,
          "--dot-color": THEME.primaryMid,
        }}
      >
        {/* Sidebar */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          user={user}
          onLogout={() => { logout?.(); router.push("/login") }}
          THEME={THEME}
        />

        {/* Main panel */}
        <div className={styles.main}>
          <Header
            activeTab={activeTab}
            search={search}
            setSearch={setSearch}
            onNewInterview={() => setShowModal(true)}
            onAddQuestion={() => window.dispatchEvent(new CustomEvent("open-add-question"))}
            onExport={handleExport}
            THEME={THEME}
          />

          <div className={styles.content}>
            {activeTab === "dashboard" && (
              <DashboardTab
                user={user}
                interviews={interviews}
                listLoading={listLoading}
                total={total}
                scheduled={scheduled}
                completed={completed}
                avgScore={avgScore}
                setActiveTab={setActiveTab}
                setShowModal={setShowModal}
                THEME={THEME}
              />
            )}

            {activeTab === "interviews" && (
              <InterviewsTab
                paginatedItems={paginatedItems}
                filtered={filtered}
                listLoading={listLoading}
                search={search}
                filterStatus={filterStatus}
                setFilterStatus={setFilterStatus}
                sortBy={sortBy}
                setSortBy={setSortBy}
                viewMode={viewMode}
                setViewMode={setViewMode}
                selectedItems={selectedItems}
                toggleSelection={toggleSelection}
                selectAll={selectAll}
                setBulkDeleteConfirm={setBulkDeleteConfirm}
                setSelectedItems={setSelectedItems}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                totalPages={totalPages}
                onDelete={del}
                copyLink={copyLink}
                THEME={THEME}
              />
            )}

            {activeTab === "questions" && <QuestionsTab THEME={THEME} />}

            {["analytics", "team", "settings"].includes(activeTab) && (
              <PlaceholderTab tabId={activeTab} THEME={THEME} />
            )}
          </div>
        </div>
      </div>
    </>
  )
}
