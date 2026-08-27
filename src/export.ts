import type { Card, Trip } from './types.ts'

export function prettyDate(iso: string): string {
  if (!iso) return ''
  const date = new Date(`${iso}T12:00:00`)
  if (Number.isNaN(date.getTime())) return iso
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })
}

function cardBlock(card: Card): string {
  const link = card.url.trim() ? ` ([link](${card.url.trim()}))` : ''
  const note = card.note.trim() ? `\n  ${card.note.trim()}` : ''
  return `- ${card.title}${link}${note}`
}

export function tripToMarkdown(trip: Trip): string {
  const lines: string[] = [`# ${trip.name}`]
  const start = prettyDate(trip.startDate)
  const end = prettyDate(trip.endDate)
  if (start && end && start !== end) lines.push(`${start} – ${end}`)
  else if (start || end) lines.push(start || end)
  lines.push('')

  if (trip.ideas.length > 0) {
    lines.push('## Ideas', '')
    for (const card of trip.ideas) lines.push(cardBlock(card))
    lines.push('')
  }

  for (const day of trip.days) {
    const dateLabel = prettyDate(day.date)
    const heading = dateLabel ? `${day.title} · ${dateLabel}` : day.title
    lines.push(`## ${heading}`, '')
    if (day.cards.length === 0) {
      lines.push('_Open — nothing parked here yet._')
    } else {
      for (const card of day.cards) lines.push(cardBlock(card))
    }
    lines.push('')
  }

  return `${lines.join('\n').trim()}\n`
}

export function hrefOf(url: string): string {
  const trimmed = url.trim()
  if (!trimmed) return ''
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
}
