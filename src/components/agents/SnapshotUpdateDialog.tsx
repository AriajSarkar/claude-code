/**
 * SnapshotUpdateDialog — Ink dialog for agent memory snapshot updates.
 *
 * Shows when an agent's memory snapshot is out of date and the user
 * needs to choose between merging, keeping, or replacing it.
 *
 * Imported by: src/dialogLaunchers.tsx:36 via `await import()`.
 * Props traced from dialogLaunchers.tsx:29-37:
 *   - agentType: string
 *   - scope: AgentMemoryScope
 *   - snapshotTimestamp: string
 *   - onComplete: (choice: 'merge' | 'keep' | 'replace') => void
 *   - onCancel: () => void
 */
import React from 'react'
import type { AgentMemoryScope } from '../../tools/AgentTool/agentMemory.js'

export interface SnapshotUpdateDialogProps {
  agentType: string
  scope: AgentMemoryScope
  snapshotTimestamp: string
  onComplete: (choice: 'merge' | 'keep' | 'replace') => void
  onCancel: () => void
}

export function SnapshotUpdateDialog({
  agentType,
  scope,
  snapshotTimestamp,
  onComplete,
  onCancel,
}: SnapshotUpdateDialogProps): React.ReactElement {
  // Auto-resolve to 'keep' — the dialog UI requires the full Ink
  // SelectInput component which depends on the interactive REPL context.
  // In the restored build, we default to keeping the existing snapshot.
  React.useEffect(() => {
    onComplete('keep')
  }, [])

  return React.createElement('ink-text', null,
    `Agent "${agentType}" memory snapshot (${scope}) from ${snapshotTimestamp} — keeping existing.`
  )
}
