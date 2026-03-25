"use client"

/**
 * Page navigation shown when the interview list exceeds `itemsPerPage`.
 */
export default function Pagination({ currentPage, totalPages, onPageChange, THEME }) {
  if (totalPages <= 1) return null

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 8,
        marginTop: 24,
      }}
    >
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        style={{
          padding: "8px 16px",
          borderRadius: THEME.radiusSm,
          border: `1.5px solid ${THEME.border}`,
          background: THEME.surface,
          color: currentPage === 1 ? THEME.textLight : THEME.text,
          cursor: currentPage === 1 ? "not-allowed" : "pointer",
          fontSize: 13,
          fontWeight: 600,
        }}
      >
        &larr; Previous
      </button>

      <div style={{ display: "flex", gap: 4 }}>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            style={{
              width: 36,
              height: 36,
              borderRadius: THEME.radiusSm,
              border: `1.5px solid ${currentPage === page ? THEME.primary : THEME.border}`,
              background: currentPage === page ? THEME.primary : THEME.surface,
              color: currentPage === page ? "#fff" : THEME.text,
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            {page}
          </button>
        ))}
      </div>

      <button
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        style={{
          padding: "8px 16px",
          borderRadius: THEME.radiusSm,
          border: `1.5px solid ${THEME.border}`,
          background: THEME.surface,
          color: currentPage === totalPages ? THEME.textLight : THEME.text,
          cursor: currentPage === totalPages ? "not-allowed" : "pointer",
          fontSize: 13,
          fontWeight: 600,
        }}
      >
        Next &rarr;
      </button>
    </div>
  )
}
