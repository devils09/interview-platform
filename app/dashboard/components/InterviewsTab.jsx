"use client"
import { useRouter } from "next/navigation"
import { toast } from "react-hot-toast"
import { ROLE_CATEGORIES } from "../../../lib/roles"
import { formatDate, pillStyle, verdictColor } from "../utils"
import SkeletonCard from "./SkeletonCard"
import BulkActionsBar from "./BulkActionsBar"
import Pagination from "./Pagination"
import styles from "../dashboard.module.css"

export default function InterviewsTab({
  /* data */
  paginatedItems,
  filtered,
  listLoading,
  search,
  /* filter / sort / view */
  filterStatus,
  setFilterStatus,
  sortBy,
  setSortBy,
  viewMode,
  setViewMode,
  /* selection */
  selectedItems,
  toggleSelection,
  selectAll,
  setBulkDeleteConfirm,
  setSelectedItems,
  /* pagination */
  currentPage,
  setCurrentPage,
  totalPages,
  /* actions */
  onDelete,
  copyLink,
  THEME,
}) {
  const router = useRouter()
  const cat = (id) => ROLE_CATEGORIES.find((c) => c.id === id) || {}

  return (
    <div className={styles.fadeIn}>
      {/* Title row */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          marginBottom: 22,
        }}
      >
        <div>
          <h1
            style={{
              fontSize: 26,
              fontWeight: 800,
              color: THEME.text,
              margin: "0 0 5px",
              fontFamily: "'Syne', sans-serif",
            }}
          >
            Interview Queue
          </h1>
          <p style={{ fontSize: 13, color: THEME.textMuted, margin: 0 }}>
            Manage and review all candidate sessions.
          </p>
        </div>

        {/* View / sort controls */}
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              padding: "8px 12px",
              borderRadius: THEME.radiusSm,
              border: `1.5px solid ${THEME.border}`,
              background: THEME.surface,
              color: THEME.text,
              fontSize: 13,
              cursor: "pointer",
            }}
          >
            <option value="date_desc">Newest First</option>
            <option value="date_asc">Oldest First</option>
            <option value="name_asc">Name A-Z</option>
            <option value="name_desc">Name Z-A</option>
            <option value="score_desc">Highest Score</option>
          </select>

          <div
            style={{
              display: "flex",
              border: `1.5px solid ${THEME.border}`,
              borderRadius: THEME.radiusSm,
              overflow: "hidden",
            }}
          >
            {["grid", "list"].map((mode) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                style={{
                  padding: "8px 12px",
                  background: viewMode === mode ? THEME.primaryLight : THEME.surface,
                  color: viewMode === mode ? THEME.primary : THEME.textMuted,
                  border: "none",
                  borderLeft: mode === "list" ? `1.5px solid ${THEME.border}` : "none",
                  cursor: "pointer",
                  fontSize: 13,
                }}
              >
                {mode === "grid" ? "\u229E Grid" : "\u2630 List"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bulk actions */}
      <BulkActionsBar
        count={selectedItems.length}
        onClear={() => setSelectedItems([])}
        onDelete={() => setBulkDeleteConfirm(true)}
        THEME={THEME}
      />

      {/* Filter pills */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {["all", "scheduled", "completed", "cancelled"].map((s) => (
          <button
            key={s}
            onClick={() => setFilterStatus(s)}
            className={`${styles.filterPill} ${filterStatus === s ? styles.filterPillActive : ""}`}
            style={{
              background: filterStatus === s ? THEME.primaryLight : THEME.surface,
              color: filterStatus === s ? THEME.primary : THEME.textMuted,
              border: `1.5px solid ${filterStatus === s ? THEME.primaryMid : THEME.border}`,
            }}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Loading skeleton */}
      {listLoading ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: viewMode === "grid" ? "1fr 1fr" : "1fr",
            gap: 16,
          }}
        >
          {[1, 2, 3, 4].map((i) => (
            <SkeletonCard key={i} THEME={THEME} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        /* Empty state */
        <div
          style={{
            background: THEME.surface,
            borderRadius: THEME.radiusLg,
            border: `2px dashed ${THEME.border}`,
            padding: "64px 24px",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 36, marginBottom: 12, opacity: 0.35 }}>&#128269;</div>
          <p style={{ fontSize: 15, fontWeight: 600, color: THEME.text, marginBottom: 5 }}>
            No results found
          </p>
          <p style={{ fontSize: 13, color: THEME.textMuted }}>
            {search ? "Try adjusting your search filters" : "No interviews matching this status."}
          </p>
        </div>
      ) : viewMode === "grid" ? (
        /* ── Grid view ── */
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {paginatedItems.map((iv, i) => {
            const c = cat(iv.category)
            const isSelected = selectedItems.includes(iv.id)
            return (
              <div
                key={iv.id}
                className={styles.cardHover}
                style={{
                  background: THEME.surface,
                  borderRadius: THEME.radiusLg,
                  border: `1.5px solid ${isSelected ? THEME.primary : THEME.border}`,
                  padding: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  boxShadow: isSelected ? `0 0 0 2px ${THEME.primary}` : THEME.shadow,
                  position: "relative",
                }}
              >
                {/* Selection checkbox */}
                <div
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleSelection(iv.id)
                  }}
                  style={{
                    position: "absolute",
                    top: 12,
                    right: 12,
                    width: 20,
                    height: 20,
                    borderRadius: 6,
                    border: `2px solid ${isSelected ? THEME.primary : THEME.border}`,
                    background: isSelected ? THEME.primary : "transparent",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    fontSize: 12,
                  }}
                >
                  {isSelected && "\u2713"}
                </div>

                {/* Candidate info */}
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 13 }}>
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        background: THEME.primaryLight,
                        borderRadius: 12,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 22,
                        border: `1px solid ${THEME.primaryMid}`,
                        flexShrink: 0,
                      }}
                    >
                      {c.icon || "\uD83D\uDCBC"}
                    </div>
                    <div>
                      <h3 style={{ fontSize: 15, fontWeight: 600, color: THEME.text, margin: 0 }}>
                        {iv.candidateName}
                      </h3>
                      <p style={{ fontSize: 12, color: THEME.textMuted, margin: "3px 0 0" }}>
                        {iv.jobRole}
                        {c.label && (
                          <span style={{ color: THEME.textLight }}>
                            {" "}
                            &middot; {c.label.split(" ")[0]}
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                  <span style={pillStyle(iv.status, THEME)}>{iv.status}</span>
                </div>

                {/* Meta row */}
                <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 12, color: THEME.textMuted, display: "flex", alignItems: "center", gap: 5 }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    {formatDate(iv.scheduledAt || iv.createdAt, { relative: true, time: !!iv.scheduledAt })}
                  </span>
                  {iv.score != null && (
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        color: verdictColor(iv.verdict, THEME),
                        background: `${verdictColor(iv.verdict, THEME)}12`,
                        padding: "2px 8px",
                        borderRadius: 6,
                        border: `1px solid ${verdictColor(iv.verdict, THEME)}25`,
                      }}
                    >
                      &#9733; {iv.score}/10 &middot; {iv.verdict}
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div style={{ display: "flex", gap: 8, paddingTop: 12, borderTop: `1px solid ${THEME.border}` }}>
                  <button
                    onClick={() => router.push(`/room/${iv.roomId}`)}
                    className={styles.btnPrimary}
                    style={{ flex: 1, padding: "9px", border: "none", borderRadius: THEME.radiusSm, fontSize: 12, fontWeight: 600, cursor: "pointer" }}
                  >
                    Enter Room
                  </button>
                  <button
                    onClick={() => copyLink(iv.roomId)}
                    title="Copy link"
                    className={styles.btnSecondary}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: THEME.radiusSm,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      background: THEME.surface,
                      border: `1.5px solid ${THEME.border}`,
                      color: THEME.textMuted,
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                    </svg>
                  </button>
                  <button
                    onClick={() => onDelete(iv)}
                    title="Delete"
                    style={{
                      width: 36,
                      height: 36,
                      background: "transparent",
                      color: THEME.textLight,
                      border: `1px solid ${THEME.border}`,
                      borderRadius: THEME.radiusSm,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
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
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        /* ── List view ── */
        <div
          style={{
            background: THEME.surface,
            borderRadius: THEME.radiusLg,
            border: `1.5px solid ${THEME.border}`,
            overflow: "hidden",
            boxShadow: THEME.shadow,
          }}
        >
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: THEME.surface2, borderBottom: `1.5px solid ${THEME.border}` }}>
                <th style={{ padding: "12px 16px", textAlign: "left", width: 40 }}>
                  <div
                    onClick={selectAll}
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: 4,
                      border: `2px solid ${selectedItems.length === paginatedItems.length && paginatedItems.length > 0 ? THEME.primary : THEME.border}`,
                      background: selectedItems.length === paginatedItems.length && paginatedItems.length > 0 ? THEME.primary : "transparent",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#fff",
                      fontSize: 11,
                    }}
                  >
                    {selectedItems.length === paginatedItems.length && paginatedItems.length > 0 && "\u2713"}
                  </div>
                </th>
                {["Candidate", "Role", "Status", "Scheduled", "Score", ""].map((h, idx) => (
                  <th
                    key={h || idx}
                    style={{
                      padding: "12px 16px",
                      textAlign: h === "" ? "right" : "left",
                      fontSize: 12,
                      fontWeight: 700,
                      color: THEME.textMuted,
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {h || "Actions"}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginatedItems.map((iv) => {
                const c = cat(iv.category)
                const isSelected = selectedItems.includes(iv.id)
                return (
                  <tr
                    key={iv.id}
                    className={styles.rowHover}
                    style={{
                      borderBottom: `1px solid ${THEME.border}`,
                      background: isSelected ? THEME.primaryLight : "transparent",
                    }}
                  >
                    <td style={{ padding: 16 }}>
                      <div
                        onClick={(e) => {
                          e.stopPropagation()
                          toggleSelection(iv.id)
                        }}
                        style={{
                          width: 18,
                          height: 18,
                          borderRadius: 4,
                          border: `2px solid ${isSelected ? THEME.primary : THEME.border}`,
                          background: isSelected ? THEME.primary : "transparent",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#fff",
                          fontSize: 11,
                        }}
                      >
                        {isSelected && "\u2713"}
                      </div>
                    </td>
                    <td style={{ padding: 16 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div
                          style={{
                            width: 36,
                            height: 36,
                            background: THEME.primaryLight,
                            borderRadius: 10,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 18,
                            border: `1px solid ${THEME.primaryMid}`,
                          }}
                        >
                          {c.icon || "\uD83D\uDCBC"}
                        </div>
                        <div>
                          <div style={{ fontSize: 14, fontWeight: 600, color: THEME.text }}>{iv.candidateName}</div>
                          <div style={{ fontSize: 12, color: THEME.textMuted }}>{iv.candidateEmail || "No email"}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: 16, fontSize: 13, color: THEME.text }}>{iv.jobRole}</td>
                    <td style={{ padding: 16 }}>
                      <span style={pillStyle(iv.status, THEME)}>{iv.status}</span>
                    </td>
                    <td style={{ padding: 16, fontSize: 13, color: THEME.textMuted }}>
                      {formatDate(iv.scheduledAt || iv.createdAt, { relative: true, time: !!iv.scheduledAt })}
                    </td>
                    <td style={{ padding: 16 }}>
                      {iv.score != null ? (
                        <span
                          style={{
                            fontSize: 13,
                            fontWeight: 700,
                            color: verdictColor(iv.verdict, THEME),
                            background: `${verdictColor(iv.verdict, THEME)}15`,
                            padding: "4px 10px",
                            borderRadius: 6,
                          }}
                        >
                          {iv.score}/10
                        </span>
                      ) : (
                        <span style={{ fontSize: 13, color: THEME.textLight }}>&mdash;</span>
                      )}
                    </td>
                    <td style={{ padding: 16, textAlign: "right" }}>
                      <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
                        <button
                          onClick={() => router.push(`/room/${iv.roomId}`)}
                          className={styles.btnPrimary}
                          style={{ padding: "8px 14px", border: "none", borderRadius: THEME.radiusSm, fontSize: 12, fontWeight: 600, cursor: "pointer" }}
                        >
                          Open
                        </button>
                        <button
                          onClick={() => copyLink(iv.roomId)}
                          className={styles.btnSecondary}
                          style={{ padding: 8, borderRadius: THEME.radiusSm, cursor: "pointer", background: THEME.surface, border: `1.5px solid ${THEME.border}`, color: THEME.textMuted }}
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                          </svg>
                        </button>
                        <button
                          onClick={() => onDelete(iv)}
                          style={{ padding: 8, background: "transparent", border: `1px solid ${THEME.border}`, borderRadius: THEME.radiusSm, cursor: "pointer", color: THEME.textLight }}
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="3 6 5 6 21 6" />
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        THEME={THEME}
      />
    </div>
  )
}
