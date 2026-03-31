/**
 * SDK tool types — type definitions for tools exposed through the
 * Agent SDK. Re-exported by agentSdkTypes.ts.
 *
 * @internal — All types are internal until the SDK API stabilises.
 */

import type { UUID } from 'crypto'

/** @internal */
export interface SDKToolDefinition {
  name: string
  description: string
  inputSchema: Record<string, unknown>
}

/** @internal */
export interface SDKToolResult {
  content: string | Array<{ type: string; text?: string }>
  isError?: boolean
}

/** @internal */
export type SDKToolHandler = (
  args: Record<string, unknown>,
) => Promise<SDKToolResult>

/** @internal Tool use event for SDK consumers */
export interface SDKToolUseEvent {
  type: 'tool_use'
  id: string
  name: string
  input: Record<string, unknown>
}

/** @internal Tool result event for SDK consumers  */
export interface SDKToolResultEvent {
  type: 'tool_result'
  tool_use_id: string
  content: string
  is_error?: boolean
}
