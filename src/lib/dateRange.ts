const MONTH_LABELS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
]

function formatMonthYear(date: Date): string {
  return `${MONTH_LABELS[date.getMonth()]} ${date.getFullYear()}`
}

/**
 * Builds a "start – end" label that automatically switches to "Present"
 * while the end date hasn't arrived yet, and to the real end date once it has.
 * Reuse this for any entry (education, experience, etc.) with a known end date.
 */
export function formatDateRange(start: Date, end: Date, now: Date = new Date()): string {
  const startLabel = formatMonthYear(start)
  const endLabel = now < end ? "Present" : formatMonthYear(end)
  return `${startLabel} – ${endLabel}`
}

export function isOngoing(end: Date, now: Date = new Date()): boolean {
  return now < end
}
