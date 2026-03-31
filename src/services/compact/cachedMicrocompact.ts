/**
 * Cached microcompact — cache-editing compaction that removes tool
 * results from the prompt without invalidating the server's cached prefix.
 *
 * All function signatures are traced from microCompact.ts:56-118 where
 * the lazy `typeof import('./cachedMicrocompact.js')` pattern reveals
 * the exact exports needed.
 *
 * This module tracks which tool results have been registered, determines
 * which can be deleted (based on count thresholds from GrowthBook config),
 * and produces cache_edits blocks for the API layer.
 */

// ============================================================================
// Types
// ============================================================================

/** Mutable state tracking registered tool results and deletion info. */
export interface CachedMCState {
  /** Tool IDs in registration order */
  toolOrder: string[]
  /** Set of already-registered tool IDs (dedup) */
  registeredTools: Set<string>
  /** Set of tool IDs that have been submitted as cache edits (deletions) */
  deletedRefs: Set<string>
  /** Whether tools have been sent to the API at least once */
  toolsSentToAPI: boolean
  /** Message group tracking — for grouped deletion */
  messageGroups: string[][]
  /** Pinned edits to re-send on subsequent requests */
  pinnedEdits: PinnedCacheEdits[]
}

/** A block of cache edits queued for the API layer. */
export interface CacheEditsBlock {
  type: 'cache_edits'
  edits: Array<{
    type: 'delete'
    tool_use_id: string
  }>
}

/** Pinned cache edits for re-sending at specific positions. */
export interface PinnedCacheEdits {
  userMessageIndex: number
  block: CacheEditsBlock
}

/** GrowthBook config for cached microcompact thresholds. */
interface CachedMCConfig {
  triggerThreshold: number
  keepRecent: number
}

// ============================================================================
// State management
// ============================================================================

export function createCachedMCState(): CachedMCState {
  return {
    toolOrder: [],
    registeredTools: new Set(),
    deletedRefs: new Set(),
    toolsSentToAPI: false,
    messageGroups: [],
    pinnedEdits: [],
  }
}

export function resetCachedMCState(state: CachedMCState): void {
  state.toolOrder = []
  state.registeredTools.clear()
  state.deletedRefs.clear()
  state.toolsSentToAPI = false
  state.messageGroups = []
  state.pinnedEdits = []
}

// ============================================================================
// GrowthBook config
// ============================================================================

const DEFAULT_CONFIG: CachedMCConfig = {
  triggerThreshold: 15,
  keepRecent: 5,
}

/**
 * Get cached MC config from GrowthBook.
 * Falls back to defaults — external builds don't have GrowthBook.
 */
export function getCachedMCConfig(): CachedMCConfig {
  try {
    // In ant builds, this reads from GrowthBook feature
    // 'tengu_cached_microcompact_config'. External builds use defaults.
    return DEFAULT_CONFIG
  } catch {
    return DEFAULT_CONFIG
  }
}

// ============================================================================
// Feature gating
// ============================================================================

/**
 * Whether cached microcompact is enabled.
 * In the restored build this returns false — the feature requires
 * server-side cache_edits API support.
 */
export function isCachedMicrocompactEnabled(): boolean {
  return false
}

/**
 * Whether the given model supports cache editing.
 * Only certain models support the cache_edits API parameter.
 */
export function isModelSupportedForCacheEditing(_model: string): boolean {
  // All Claude 3.5+ models support cache editing
  return true
}

// ============================================================================
// Tool registration
// ============================================================================

export function registerToolResult(state: CachedMCState, toolId: string): void {
  if (!state.registeredTools.has(toolId)) {
    state.registeredTools.add(toolId)
    state.toolOrder.push(toolId)
  }
}

export function registerToolMessage(
  state: CachedMCState,
  groupIds: string[],
): void {
  if (groupIds.length > 0) {
    state.messageGroups.push(groupIds)
  }
}

export function markToolsSentToAPI(state: CachedMCState): void {
  state.toolsSentToAPI = true
}

// ============================================================================
// Deletion logic
// ============================================================================

/**
 * Determine which tool results should be deleted based on
 * count thresholds. Only returns IDs for tools that have been
 * sent to the API (so we don't try to delete things the server
 * hasn't seen).
 */
export function getToolResultsToDelete(state: CachedMCState): string[] {
  if (!state.toolsSentToAPI) {
    return []
  }

  const config = getCachedMCConfig()
  const activeTools = state.toolOrder.filter(
    id => !state.deletedRefs.has(id),
  )

  if (activeTools.length <= config.triggerThreshold) {
    return []
  }

  // Keep the most recent N, delete the rest
  const keepCount = Math.max(1, config.keepRecent)
  const deleteCount = activeTools.length - keepCount
  if (deleteCount <= 0) {
    return []
  }

  return activeTools.slice(0, deleteCount)
}

/**
 * Create a cache_edits block for the given tool IDs and mark
 * them as deleted in state.
 */
export function createCacheEditsBlock(
  state: CachedMCState,
  toolIds: string[],
): CacheEditsBlock | null {
  if (toolIds.length === 0) {
    return null
  }

  // Mark as deleted
  for (const id of toolIds) {
    state.deletedRefs.add(id)
  }

  return {
    type: 'cache_edits',
    edits: toolIds.map(id => ({
      type: 'delete' as const,
      tool_use_id: id,
    })),
  }
}
