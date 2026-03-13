export function timestampToDate(ts: number, isMs = false): Date {
  return new Date(isMs ? ts : ts * 1000)
}

export function dateToTimestamp(date: Date, isMs = false): number {
  return isMs ? date.getTime() : Math.floor(date.getTime() / 1000)
}

export function formatDate(date: Date): string {
  return date.toISOString().slice(0, 19).replace('T', ' ') + ' UTC'
}

export function formatLocalDate(date: Date): string {
  return date.toLocaleString()
}