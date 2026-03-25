/**
 * Exports an array of objects to a downloadable CSV file.
 */
export function exportToCSV(data, filename) {
  if (!data.length) return

  const headers = Object.keys(data[0]).join(",")
  const rows = data.map((row) =>
    Object.values(row)
      .map((val) =>
        typeof val === "string" ? `"${val.replace(/"/g, '""')}"` : val
      )
      .join(",")
  )

  const csv = [headers, ...rows].join("\n")
  const blob = new Blob([csv], { type: "text/csv" })
  const url = window.URL.createObjectURL(blob)

  const a = document.createElement("a")
  a.href = url
  a.download = `${filename}-${new Date().toISOString().split("T")[0]}.csv`
  a.click()
  window.URL.revokeObjectURL(url)
}
