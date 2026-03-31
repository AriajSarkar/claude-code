import type { BetaContentBlock } from '@anthropic-ai/sdk/resources/beta/messages/messages.mjs'

/**
 * A connector_text content block returned by the API when the
 * connector_text beta header is active. The API inserts these between
 * tool_result and the model's next text block as implicit separators.
 * The UI can choose to render, strip, or style them differently from
 * regular assistant text.
 */
export interface ConnectorTextBlock {
  type: 'connector_text'
  text: string
  /** Cache control metadata when present on this block. */
  cache_control?: { type: 'ephemeral'; ttl?: '1h'; scope?: string } | null
}

/**
 * Streaming delta counterpart of ConnectorTextBlock.
 */
export interface ConnectorTextDelta {
  type: 'connector_text_delta'
  text: string
}

/**
 * Type guard — checks whether a content block is a ConnectorTextBlock.
 * Works with both typed SDK blocks and raw deserialized objects.
 */
export function isConnectorTextBlock(
  block: BetaContentBlock | ConnectorTextBlock | { type: string },
): block is ConnectorTextBlock {
  return block != null && (block as ConnectorTextBlock).type === 'connector_text'
}
