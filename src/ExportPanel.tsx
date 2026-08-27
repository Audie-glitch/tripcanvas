import { useState } from 'react'
import { tripToMarkdown } from './export.ts'
import type { Trip } from './types.ts'

interface ExportPanelProps {
  trip: Trip
  onClose: () => void
}

export function ExportPanel({ trip, onClose }: ExportPanelProps) {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const markdown = tripToMarkdown(trip)

  async function copy() {
    try {
      await navigator.clipboard.writeText(markdown)
      setCopyState('copied')
      window.setTimeout(() => setCopyState('idle'), 1600)
    } catch {
      setCopyState('failed')
    }
  }

  return (
    <div className="overlay no-print" role="dialog" aria-label="Export itinerary">
      <div className="overlay-card">
        <header className="overlay-head">
          <div>
            <p className="eyebrow">Share</p>
            <h2>Markdown itinerary</h2>
          </div>
          <button type="button" className="text-btn" onClick={onClose}>
            Close
          </button>
        </header>
        <pre className="markdown-preview">{markdown}</pre>
        <div className="overlay-actions">
          <button type="button" className="btn primary" onClick={() => void copy()}>
            {copyState === 'copied' ? 'Copied' : copyState === 'failed' ? 'Copy failed' : 'Copy markdown'}
          </button>
          <button type="button" className="btn ghost" onClick={() => window.print()}>
            Print
          </button>
        </div>
      </div>
    </div>
  )
}
