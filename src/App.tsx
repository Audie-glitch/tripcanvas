import { useEffect, useMemo, useState } from 'react'
import { CardView } from './CardView.tsx'
import { EmptyStart } from './EmptyStart.tsx'
import { prettyDate, tripToMarkdown } from './export.ts'
import { ExportPanel } from './ExportPanel.tsx'
import { LaneColumn } from './LaneColumn.tsx'
import { lisbonSample } from './sample.ts'
import { loadTrip, saveTrip } from './storage.ts'
import {
  addCardToLane,
  appendDay,
  createTrip,
  moveCard,
  removeCard,
  removeDay,
  updateCard,
  updateDay,
  type Lane,
} from './trip.ts'
import type { Trip } from './types.ts'

export default function App() {
  const [trip, setTrip] = useState<Trip | null>(() => loadTrip())
  const [draggingId, setDraggingId] = useState<string | null>(null)
  const [overLane, setOverLane] = useState<Lane | null>(null)
  const [showExport, setShowExport] = useState(false)

  useEffect(() => {
    saveTrip(trip)
  }, [trip])

  const markdown = useMemo(() => (trip ? tripToMarkdown(trip) : ''), [trip])

  function replaceTrip(next: Trip) {
    setShowExport(false)
    setTrip(next)
  }

  function loadSample() {
    if (trip && !window.confirm('Replace the current board with the Lisbon sample?')) return
    replaceTrip(lisbonSample())
  }

  function newTrip() {
    if (trip && !window.confirm('Start a new trip? The current board will be cleared from this browser.')) {
      return
    }
    setShowExport(false)
    setTrip(null)
  }

  function dropOnLane(lane: Lane, index?: number) {
    if (!draggingId) return
    setTrip((current) => (current ? moveCard(current, draggingId, lane, index) : current))
    setDraggingId(null)
    setOverLane(null)
  }

  function dropOnCard(lane: Lane, cardId: string) {
    if (!trip || !draggingId) return
    const cards = lane === 'ideas' ? trip.ideas : trip.days.find((day) => day.id === lane)?.cards
    const index = cards?.findIndex((card) => card.id === cardId) ?? -1
    dropOnLane(lane, index < 0 ? undefined : index)
  }

  if (!trip) {
    return (
      <EmptyStart
        onCreate={(name, startDate, endDate) => replaceTrip(createTrip(name, startDate, endDate))}
        onSample={() => replaceTrip(lisbonSample())}
      />
    )
  }

  const range =
    trip.startDate || trip.endDate
      ? [prettyDate(trip.startDate), prettyDate(trip.endDate)].filter(Boolean).join(' – ')
      : ''

  return (
    <div className="app">
      <header className="top no-print">
        <div className="brand">
          <p className="eyebrow">TripCanvas</p>
          <input
            className="trip-name"
            value={trip.name}
            onChange={(event) => setTrip({ ...trip, name: event.target.value })}
            aria-label="Trip name"
          />
          <p className="tagline">A trip board, not a 20-step planner.</p>
        </div>
        <div className="trip-meta">
          <label>
            Start
            <input
              type="date"
              value={trip.startDate}
              onChange={(event) => setTrip({ ...trip, startDate: event.target.value })}
            />
          </label>
          <label>
            End
            <input
              type="date"
              value={trip.endDate}
              onChange={(event) => setTrip({ ...trip, endDate: event.target.value })}
            />
          </label>
        </div>
        <div className="top-actions">
          <button type="button" className="btn ghost" onClick={() => setTrip(appendDay(trip))}>
            Add a day
          </button>
          <button type="button" className="btn ghost" onClick={() => setShowExport(true)}>
            Export
          </button>
          <button type="button" className="btn ghost" onClick={() => window.print()}>
            Print
          </button>
          <button type="button" className="text-btn" onClick={loadSample}>
            Sample
          </button>
          <button type="button" className="text-btn" onClick={newTrip}>
            New trip
          </button>
        </div>
      </header>

      <main className="board no-print">
        <LaneColumn
          variant="ideas"
          title="Ideas"
          subtitle="Unscheduled — park anything"
          hint="Drop here to leave it loose"
          isOver={overLane === 'ideas'}
          onDragEnter={() => setOverLane('ideas')}
          onDragLeave={() => undefined}
          onDropLane={() => dropOnLane('ideas')}
          onAdd={(title) => setTrip(addCardToLane(trip, 'ideas', title))}
        >
          {trip.ideas.length === 0 ? <p className="lane-empty">Nothing parked yet.</p> : null}
          {trip.ideas.map((card) => (
            <CardView
              key={card.id}
              card={card}
              days={trip.days}
              lane="ideas"
              draggingId={draggingId}
              onDragStart={setDraggingId}
              onDragEnd={() => {
                setDraggingId(null)
                setOverLane(null)
              }}
              onDropOnCard={(cardId) => dropOnCard('ideas', cardId)}
              onMove={(dest) => setTrip(moveCard(trip, card.id, dest))}
              onSave={(patch) => setTrip(updateCard(trip, card.id, patch))}
              onRemove={() => setTrip(removeCard(trip, card.id))}
            />
          ))}
        </LaneColumn>

        {trip.days.map((day) => (
          <LaneColumn
            key={day.id}
            title={
              <input
                className="day-title"
                value={day.title}
                onChange={(event) => setTrip(updateDay(trip, day.id, { title: event.target.value }))}
                aria-label="Day title"
              />
            }
            subtitle={prettyDate(day.date) || 'No date pinned'}
            hint="Drop a card onto this day"
            isOver={overLane === day.id}
            onDragEnter={() => setOverLane(day.id)}
            onDragLeave={() => undefined}
            onDropLane={() => dropOnLane(day.id)}
            onAdd={(title) => setTrip(addCardToLane(trip, day.id, title))}
            footer={
              <div className="day-tools">
                <input
                  type="date"
                  value={day.date}
                  onChange={(event) => setTrip(updateDay(trip, day.id, { date: event.target.value }))}
                  aria-label={`${day.title} date`}
                />
                <button
                  type="button"
                  className="text-btn danger"
                  onClick={() => setTrip(removeDay(trip, day.id))}
                >
                  Remove day
                </button>
              </div>
            }
          >
            {day.cards.length === 0 ? <p className="lane-empty">Open day.</p> : null}
            {day.cards.map((card) => (
              <CardView
                key={card.id}
                card={card}
                days={trip.days}
                lane={day.id}
                draggingId={draggingId}
                onDragStart={setDraggingId}
                onDragEnd={() => {
                  setDraggingId(null)
                  setOverLane(null)
                }}
                onDropOnCard={(cardId) => dropOnCard(day.id, cardId)}
                onMove={(dest) => setTrip(moveCard(trip, card.id, dest))}
                onSave={(patch) => setTrip(updateCard(trip, card.id, patch))}
                onRemove={() => setTrip(removeCard(trip, card.id))}
              />
            ))}
          </LaneColumn>
        ))}
      </main>

      <p className="colophon no-print">Local only. No login, no maps key, nothing is posted.</p>

      {showExport ? <ExportPanel trip={trip} onClose={() => setShowExport(false)} /> : null}

      <article className="print-sheet" aria-hidden="true">
        <p className="eyebrow">TripCanvas</p>
        <h1>{trip.name}</h1>
        {range ? <p className="print-range">{range}</p> : null}
        <pre>{markdown}</pre>
      </article>
    </div>
  )
}
