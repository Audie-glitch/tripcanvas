import { useState, type DragEvent, type FormEvent, type ReactNode } from 'react'

interface LaneColumnProps {
  title: ReactNode
  subtitle?: string
  hint: string
  isOver: boolean
  onDragEnter: () => void
  onDragLeave: () => void
  onDropLane: () => void
  onAdd: (title: string) => void
  children: ReactNode
  footer?: ReactNode
  variant?: 'ideas' | 'day'
}

export function LaneColumn({
  title,
  subtitle,
  hint,
  isOver,
  onDragEnter,
  onDragLeave,
  onDropLane,
  onAdd,
  children,
  footer,
  variant = 'day',
}: LaneColumnProps) {
  const [draft, setDraft] = useState('')

  function handleDragOver(event: DragEvent<HTMLElement>) {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }

  function handleDrop(event: DragEvent<HTMLElement>) {
    event.preventDefault()
    onDropLane()
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    const titleText = draft.trim()
    if (!titleText) return
    onAdd(titleText)
    setDraft('')
  }

  return (
    <section
      className={`lane ${variant}${isOver ? ' is-over' : ''}`}
      onDragEnter={onDragEnter}
      onDragLeave={onDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <header className="lane-head">
        <div>
          <h2>{title}</h2>
          {subtitle ? <p className="lane-sub">{subtitle}</p> : null}
        </div>
        {footer}
      </header>
      <div className="lane-cards">{children}</div>
      <p className="drop-hint no-print">{hint}</p>
      <form className="add-card no-print" onSubmit={submit}>
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={variant === 'ideas' ? 'Park an idea' : 'Add a place or activity'}
          aria-label={variant === 'ideas' ? 'New idea' : 'New place or activity'}
        />
        <button type="submit" className="btn" disabled={!draft.trim()}>
          Add
        </button>
      </form>
    </section>
  )
}
