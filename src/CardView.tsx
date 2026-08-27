import { useState, type DragEvent } from 'react'
import { hrefOf } from './export.ts'
import type { Card, Day } from './types.ts'

type CopyState = 'idle' | 'saved'

interface CardViewProps {
  card: Card
  days: Day[]
  lane: 'ideas' | string
  draggingId: string | null
  onDragStart: (cardId: string) => void
  onDragEnd: () => void
  onDropOnCard: (cardId: string) => void
  onMove: (destLane: 'ideas' | string) => void
  onSave: (patch: { title: string; note: string; url: string }) => void
  onRemove: () => void
}

export function CardView({
  card,
  days,
  lane,
  draggingId,
  onDragStart,
  onDragEnd,
  onDropOnCard,
  onMove,
  onSave,
  onRemove,
}: CardViewProps) {
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(card.title)
  const [note, setNote] = useState(card.note)
  const [url, setUrl] = useState(card.url)
  const [saved, setSaved] = useState<CopyState>('idle')

  function beginEdit() {
    setTitle(card.title)
    setNote(card.note)
    setUrl(card.url)
    setEditing(true)
  }

  function commit() {
    const nextTitle = title.trim()
    if (!nextTitle) return
    onSave({ title: nextTitle, note: note.trim(), url: url.trim() })
    setEditing(false)
    setSaved('saved')
    window.setTimeout(() => setSaved('idle'), 900)
  }

  function handleDragStart(event: DragEvent<HTMLElement>) {
    event.dataTransfer.setData('text/plain', card.id)
    event.dataTransfer.effectAllowed = 'move'
    onDragStart(card.id)
  }

  function handleDragOver(event: DragEvent<HTMLElement>) {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }

  function handleDrop(event: DragEvent<HTMLElement>) {
    event.preventDefault()
    event.stopPropagation()
    onDropOnCard(card.id)
  }

  const link = hrefOf(card.url)

  return (
    <article
      className={`place-card${draggingId === card.id ? ' is-dragging' : ''}${saved === 'saved' ? ' just-saved' : ''}`}
      draggable={!editing}
      onDragStart={handleDragStart}
      onDragEnd={onDragEnd}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      {editing ? (
        <form
          className="card-edit"
          onSubmit={(event) => {
            event.preventDefault()
            commit()
          }}
        >
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            aria-label="Title"
            placeholder="Place or activity"
          />
          <textarea
            value={note}
            onChange={(event) => setNote(event.target.value)}
            aria-label="Note"
            placeholder="Optional note"
            rows={2}
          />
          <input
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            aria-label="URL"
            placeholder="Optional URL"
          />
          <div className="card-edit-actions">
            <button type="submit" className="btn">
              Save
            </button>
            <button type="button" className="btn ghost" onClick={() => setEditing(false)}>
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <>
          <h3>{card.title}</h3>
          {card.note ? <p className="card-note">{card.note}</p> : null}
          {link ? (
            <a className="card-link" href={link} target="_blank" rel="noreferrer">
              Open link
            </a>
          ) : null}
          <div className="card-tools no-print">
            <label>
              <span>Move</span>
              <select
                value={lane}
                onChange={(event) => onMove(event.target.value)}
                aria-label={`Move ${card.title}`}
              >
                <option value="ideas">Ideas</option>
                {days.map((day) => (
                  <option key={day.id} value={day.id}>
                    {day.title}
                  </option>
                ))}
              </select>
            </label>
            <button type="button" className="text-btn" onClick={beginEdit}>
              Edit
            </button>
            <button type="button" className="text-btn danger" onClick={onRemove}>
              Remove
            </button>
          </div>
        </>
      )}
    </article>
  )
}
