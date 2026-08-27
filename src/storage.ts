import type { Trip } from './types.ts'

const STORAGE_KEY = 'tripcanvas-v1'

function isTrip(value: unknown): value is Trip {
  if (!value || typeof value !== 'object') return false
  const trip = value as Trip
  return (
    typeof trip.id === 'string' &&
    typeof trip.name === 'string' &&
    typeof trip.startDate === 'string' &&
    typeof trip.endDate === 'string' &&
    Array.isArray(trip.days) &&
    Array.isArray(trip.ideas)
  )
}

export function loadTrip(): Trip | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed: unknown = JSON.parse(raw)
    return isTrip(parsed) ? parsed : null
  } catch {
    return null
  }
}

export function saveTrip(trip: Trip | null): void {
  if (!trip) {
    localStorage.removeItem(STORAGE_KEY)
    return
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trip))
}
