/**
 * Snip projection — projects the snipped (truncated) view of messages
 * so callers that need the full history can see the pre-snip state while
 * the API only sees the snipped view.
 *
 * Imported by QueryEngine.ts:125 via conditional require() behind
 * feature('HISTORY_SNIP').
 *
 * The key export is `isSnipBoundaryMessage()` used at QueryEngine.ts:1279.
 */
import type { Message } from '../../types/message.js'

/**
 * Check whether a message is a snip boundary marker.
 * Snip boundaries are system messages with subtype 'compact_boundary'
 * that also carry snip metadata.
 */
export function isSnipBoundaryMessage(message: Message): boolean {
  return (
    message.type === 'system' &&
    'subtype' in message &&
    message.subtype === 'compact_boundary' &&
    // Snip boundaries are distinguished from regular compact boundaries
    // by the presence of snipMetadata on the compactMetadata
    !!(message as Record<string, unknown>).compactMetadata &&
    !!(
      (message as Record<string, unknown>).compactMetadata as Record<
        string,
        unknown
      >
    )?.isSnipBoundary
  )
}

/**
 * Project a snipped view of messages for the API.
 * Returns the subset of messages visible after snipping.
 */
export function projectSnippedView(messages: Message[]): Message[] {
  // Find the last snip boundary
  let lastSnipIdx = -1
  for (let i = messages.length - 1; i >= 0; i--) {
    if (isSnipBoundaryMessage(messages[i]!)) {
      lastSnipIdx = i
      break
    }
  }

  if (lastSnipIdx === -1) {
    return messages
  }

  // Return only messages after (and including) the snip boundary
  return messages.slice(lastSnipIdx)
}
