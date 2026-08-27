import { useState, type FormEvent } from 'react'

interface EmptyStartProps {
  onCreate: (name: string, startDate: string, endDate: string) => void
  onSample: () => void
}

export function EmptyStart({ onCreate, onSample }: EmptyStartProps) {
  const [name, setName] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')

  function submit(event: FormEvent) {
    event.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    onCreate(trimmed, startDate, endDate)
  }

  return (
    <div className="gate">
      <div className="gate-card">
        <div className="mark" aria-hidden="true">
          <svg viewBox="0 0 32 32" width="42" height="42">
            <rect width="32" height="32" rx="7" fill="#152028" />
            <path
              d="M6.4 10.1 13 7.5l6.3 2.7 6.3-2.5V22.8L19.3 25.4 13 22.7 6.4 25.1V10.1Z"
              fill="#e7f3ef"
            />
            <path d="M13 7.5v15.2M19.3 10.2v15.2" stroke="#152028" strokeWidth="1" opacity="0.2" />
            <path
              d="M10.1 19.1c1.7-4.3 4.8-6.4 7.6-3.6 2.1 2.1 3.8 1.2 5.7-1.8"
              stroke="#0f766e"
              strokeWidth="1.85"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="10.1" cy="19.1" r="1.75" fill="#152028" />
            <circle cx="23.4" cy="13.7" r="1.75" fill="#0f766e" />
          </svg>
        </div>
        <p className="eyebrow">TripCanvas</p>
        <h1>A trip board, not a 20-step planner.</h1>
        <p className="lede">
          Name the trip and start dropping places. Days stay loose. Ideas can sit unscheduled.
          Everything stays in this browser.
        </p>
        <form className="gate-form" onSubmit={submit}>
          <label>
            Trip name
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Lisbon, road trip, just us"
              autoFocus
            />
          </label>
          <div className="date-row">
            <label>
              Start <span className="opt">optional</span>
              <input
                type="date"
                value={startDate}
                onChange={(event) => setStartDate(event.target.value)}
              />
            </label>
            <label>
              End <span className="opt">optional</span>
              <input
                type="date"
                value={endDate}
                onChange={(event) => setEndDate(event.target.value)}
              />
            </label>
          </div>
          <button type="submit" className="btn primary" disabled={!name.trim()}>
            Open the board
          </button>
        </form>
        <button type="button" className="text-btn sample" onClick={onSample}>
          Try a Lisbon weekend
        </button>
      </div>
    </div>
  )
}
