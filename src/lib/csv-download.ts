const UTF8_BOM = "\uFEFF"

/**
 * Triggers a browser download of `csv` as `filename`.
 *
 * The UTF-8 BOM is prepended so spreadsheet tools (Excel on Windows in
 * particular) detect UTF-8 and do not mangle Cyrillic titles. The object URL
 * is revoked right after the click to avoid leaking it.
 */
export function downloadCsv(filename: string, csv: string): void {
  const blob = new Blob([UTF8_BOM + csv], {
    type: "text/csv;charset=utf-8",
  })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  link.rel = "noopener"
  link.click()
  URL.revokeObjectURL(url)
}
