const CRLF = "\r\n"

/**
 * Escapes a single CSV field as described by RFC 4180: a field is wrapped in
 * double quotes when it contains a comma, a double quote, CR or LF, and inner
 * double quotes are doubled. Plain values are emitted as-is.
 */
export function escapeCsvField(value: string): string {
  if (/[",\r\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`
  }
  return value
}

/**
 * Serializes rows of already-stringified values into a CSV document with CRLF
 * line endings and a trailing CRLF after the last row.
 */
export function toCsv(rows: readonly (readonly string[])[]): string {
  if (rows.length === 0) {
    return ""
  }
  return rows.map((row) => row.map(escapeCsvField).join(",")).join(CRLF) + CRLF
}

/** Column contract of the board export (AC2). */
export const BOARD_CSV_COLUMNS = ["id", "title", "status", "assignee"] as const

/**
 * Minimal shape the export needs. Kept structural on purpose: the UI `Task`
 * type (src/components/task-list.tsx) satisfies it, and lib/ does not have to
 * import from components/.
 */
export interface CsvTask {
  id: string
  title: string
  status: string
  assignee?: string
}

/** Builds the CSV document for the current board. */
export function buildTasksCsv(tasks: readonly CsvTask[]): string {
  return toCsv([
    BOARD_CSV_COLUMNS,
    ...tasks.map((task) => [
      task.id,
      task.title,
      task.status,
      task.assignee ?? "",
    ]),
  ])
}
