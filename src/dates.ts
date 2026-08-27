export function addDays(iso: string, amount: number): string {
  const date = new Date(`${iso}T12:00:00`)
  if (Number.isNaN(date.getTime())) return ''
  date.setDate(date.getDate() + amount)
  return date.toISOString().slice(0, 10)
}

export function weekdayLabel(iso: string): string {
  const date = new Date(`${iso}T12:00:00`)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('en-US', { weekday: 'long' })
}

export function eachDate(start: string, end: string): string[] {
  if (!start) return []
  const last = end && end >= start ? end : start
  const out: string[] = []
  let cursor = start
  for (let i = 0; i < 14; i += 1) {
    out.push(cursor)
    if (cursor >= last) break
    const next = addDays(cursor, 1)
    if (!next) break
    cursor = next
  }
  return out
}
