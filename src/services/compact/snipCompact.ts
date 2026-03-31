/**
 * Snip compaction — mid-tier compaction between microcompact (content-clear
 * tool results) and full LLM compact (summarize entire conversation).
 *
 * "Snipping" truncates the history at a snip boundary and replaces the
 * prefix with a compact summary, similar to how a tape splicer cuts and
 * re-joins. This is cheaper than full compact because it reuses the
 * existing summary prefix rather than regenerating it.
 *
 * Imported by QueryEngine.ts:122 via conditional require() behind
 * feature('HISTORY_SNIP').
 *
 * Also used in query.ts:4152 with the same `typeof import()` pattern.
 */
import type { Message } from '../../types/message.js'

export interface SnipCompactOptions {
  /** Force snip even if thresholds aren't met */
  force?: boolean
}

export interface SnipCompactResult {
  /** Whether a snip was performed */
  snipped: boolean
  /** Messages after snip (unchanged if no snip was needed) */
  messages: Message[]
  /** Number of messages removed by the snip */
  removedCount?: number
}

/**
 * Check if snip compaction should fire and apply it.
 *
 * Examines the message store for snip boundaries placed by previous
 * compact operations. When the message count after the last boundary
 * exceeds the configured threshold, truncates everything before the
 * boundary and replaces it with the boundary's summary.
 *
 * @param store     The current message array
 * @param options   Optional config — `force: true` bypasses thresholds
 * @returns         Result with the (possibly snipped) message array
 */
export function snipCompactIfNeeded(
  store: Message[],
  options?: SnipCompactOptions,
): SnipCompactResult {
  // In the restored build, snip compaction is disabled (HISTORY_SNIP
  // feature flag is false in external builds). The function must exist
  // for the `typeof import()` cast but is never called at runtime.
  return {
    snipped: false,
    messages: store,
  }
}
