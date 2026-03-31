/**
 * AssistantSessionChooser — Ink component for selecting a KAIROS
 * assistant session to attach to.
 *
 * Imported by: src/dialogLaunchers.tsx:63 via `await import()`.
 * Props traced from dialogLaunchers.tsx:58-64:
 *   - sessions: AssistantSession[]
 *   - onSelect: (id: string) => void
 *   - onCancel: () => void
 */
import React from 'react'
import type { AssistantSession } from './sessionDiscovery.js'

export interface AssistantSessionChooserProps {
  sessions: AssistantSession[]
  onSelect: (id: string) => void
  onCancel: () => void
}

export function AssistantSessionChooser({
  sessions,
  onSelect,
  onCancel,
}: AssistantSessionChooserProps): React.ReactElement {
  // Auto-select first session if available, otherwise cancel.
  // The full interactive picker requires the full KAIROS + bridge system.
  React.useEffect(() => {
    if (sessions.length > 0 && sessions[0]) {
      onSelect(sessions[0].id)
    } else {
      onCancel()
    }
  }, [])

  return React.createElement('ink-text', null,
    sessions.length > 0
      ? `Selecting session: ${sessions[0]?.id ?? 'unknown'}`
      : 'No assistant sessions available.',
  )
}
