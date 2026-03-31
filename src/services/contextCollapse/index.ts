/**
 * Context collapse service — live context management that collapses
 * older conversation spans into summaries, keeping the context window
 * within limits.
 *
 * Imported by:
 * - src/components/TokenWarning.tsx:28 via require() behind feature('CONTEXT_COLLAPSE')
 * - src/query.ts via require() behind feature('CONTEXT_COLLAPSE')
 * - src/utils/sessionStorage.ts
 * - src/utils/sessionRestore.ts
 *
 * Exports traced from TokenWarning.tsx:33-36:
 *   - getStats(): CollapseStats
 *   - subscribe(cb): unsubscribe
 *   - isContextCollapseEnabled(): boolean
 */

// ============================================================================
// Types
// ============================================================================

export interface CollapseHealthStats {
  totalErrors: number
  totalEmptySpawns: number
  emptySpawnWarningEmitted: boolean
}

export interface CollapseStats {
  /** Number of spans that have been collapsed (summarized) */
  collapsedSpans: number
  /** Number of spans staged for collapse (in-progress) */
  stagedSpans: number
  /** Health metrics for collapse agent */
  health: CollapseHealthStats
}

// ============================================================================
// State
// ============================================================================

const listeners = new Set<() => void>()

const state: CollapseStats = {
  collapsedSpans: 0,
  stagedSpans: 0,
  health: {
    totalErrors: 0,
    totalEmptySpawns: 0,
    emptySpawnWarningEmitted: false,
  },
}

// ============================================================================
// Public API
// ============================================================================

/**
 * Check whether context collapse is enabled.
 * Requires the CONTEXT_COLLAPSE feature flag + GrowthBook config.
 * In the restored build, this returns false.
 */
export function isContextCollapseEnabled(): boolean {
  return false
}

/**
 * Get the current collapse statistics.
 * Used by TokenWarning to show "x / y summarized" progress.
 */
export function getStats(): CollapseStats {
  return state
}

/**
 * Subscribe to state changes (for useSyncExternalStore).
 * Returns an unsubscribe function.
 */
export function subscribe(callback: () => void): () => void {
  listeners.add(callback)
  return () => {
    listeners.delete(callback)
  }
}
