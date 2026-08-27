import { addDays, eachDate, weekdayLabel } from './dates.ts'
import { uid } from './ids.ts'
import type { Card, Day, Trip } from './types.ts'

export function blankCard(title: string, note = '', url = ''): Card {
  return { id: uid(), title, note, url }
}

export function blankDay(title: string, date = ''): Day {
  return { id: uid(), title, date, cards: [] }
}

export function createTrip(name: string, startDate: string, endDate: string): Trip {
  const dates = eachDate(startDate, endDate)
  const days =
    dates.length > 0
      ? dates.map((date, index) =>
          blankDay(weekdayLabel(date) || `Day ${index + 1}`, date),
        )
      : [blankDay('Day 1')]
  return {
    id: uid(),
    name,
    startDate,
    endDate,
    days,
    ideas: [],
  }
}

export function appendDay(trip: Trip): Trip {
  const last = trip.days[trip.days.length - 1]
  const nextDate = last?.date ? addDays(last.date, 1) : ''
  const title = nextDate ? weekdayLabel(nextDate) || `Day ${trip.days.length + 1}` : `Day ${trip.days.length + 1}`
  return { ...trip, days: [...trip.days, blankDay(title, nextDate)] }
}

export type Lane = 'ideas' | string

function cardsOf(trip: Trip, lane: Lane): Card[] {
  if (lane === 'ideas') return trip.ideas
  return trip.days.find((day) => day.id === lane)?.cards ?? []
}

function withCards(trip: Trip, lane: Lane, cards: Card[]): Trip {
  if (lane === 'ideas') return { ...trip, ideas: cards }
  return {
    ...trip,
    days: trip.days.map((day) => (day.id === lane ? { ...day, cards } : day)),
  }
}

export function addCardToLane(trip: Trip, lane: Lane, title: string): Trip {
  const trimmed = title.trim()
  if (!trimmed) return trip
  return withCards(trip, lane, [...cardsOf(trip, lane), blankCard(trimmed)])
}

export function updateCard(trip: Trip, cardId: string, patch: Partial<Card>): Trip {
  const mapCards = (cards: Card[]) =>
    cards.map((card) => (card.id === cardId ? { ...card, ...patch } : card))
  return {
    ...trip,
    ideas: mapCards(trip.ideas),
    days: trip.days.map((day) => ({ ...day, cards: mapCards(day.cards) })),
  }
}

export function removeCard(trip: Trip, cardId: string): Trip {
  return {
    ...trip,
    ideas: trip.ideas.filter((card) => card.id !== cardId),
    days: trip.days.map((day) => ({
      ...day,
      cards: day.cards.filter((card) => card.id !== cardId),
    })),
  }
}

export function removeDay(trip: Trip, dayId: string): Trip {
  const day = trip.days.find((item) => item.id === dayId)
  if (!day) return trip
  return {
    ...trip,
    ideas: [...trip.ideas, ...day.cards],
    days: trip.days.filter((item) => item.id !== dayId),
  }
}

export function updateDay(trip: Trip, dayId: string, patch: Partial<Day>): Trip {
  return {
    ...trip,
    days: trip.days.map((day) => (day.id === dayId ? { ...day, ...patch } : day)),
  }
}

function findLane(trip: Trip, cardId: string): { lane: Lane; index: number; card: Card } | null {
  const ideaIndex = trip.ideas.findIndex((card) => card.id === cardId)
  if (ideaIndex >= 0) return { lane: 'ideas', index: ideaIndex, card: trip.ideas[ideaIndex] }
  for (const day of trip.days) {
    const index = day.cards.findIndex((card) => card.id === cardId)
    if (index >= 0) return { lane: day.id, index, card: day.cards[index] }
  }
  return null
}

export function moveCard(trip: Trip, cardId: string, destLane: Lane, destIndex?: number): Trip {
  const found = findLane(trip, cardId)
  if (!found) return trip
  const without = withCards(
    trip,
    found.lane,
    cardsOf(trip, found.lane).filter((card) => card.id !== cardId),
  )
  const destCards = cardsOf(without, destLane)
  let index = destIndex ?? destCards.length
  if (found.lane === destLane && found.index < index) index -= 1
  if (index < 0) index = 0
  if (index > destCards.length) index = destCards.length
  const next = [...destCards]
  next.splice(index, 0, found.card)
  return withCards(without, destLane, next)
}
