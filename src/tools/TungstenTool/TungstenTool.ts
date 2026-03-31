/**
 * TungstenTool — Anthropic-internal remote sandbox execution tool.
 *
 * Provides live code execution in a sandboxed Tungsten container session.
 * Ant-only: guarded by `process.env.USER_TYPE === 'ant'` in tools.ts:215.
 *
 * Additionally used by:
 * - commands/clear/caches.ts:96 — calls TungstenTool.clearCache()
 * - components/agents/ToolSelector.tsx:22 — reads TungstenTool.name
 *
 * Since this tool wraps internal Anthropic infra, isEnabled() returns false
 * in the restored build. The tool object itself must exist because tools.ts
 * imports it unconditionally (outside the require() guard).
 */
import { z } from 'zod/v4'
import { buildTool } from '../../Tool.js'
import { lazySchema } from '../../utils/lazySchema.js'

export const TUNGSTEN_TOOL_NAME = 'Tungsten' as const

const inputSchema = lazySchema(() =>
  z.strictObject({
    command: z
      .string()
      .describe('The command to execute in the Tungsten sandbox.'),
  }),
)
type InputSchema = ReturnType<typeof inputSchema>

export const TungstenTool = buildTool({
  name: TUNGSTEN_TOOL_NAME,
  searchHint: 'remote sandbox code execution container',
  maxResultSizeChars: 200_000,
  get inputSchema(): InputSchema {
    return inputSchema()
  },
  isEnabled() {
    // Tungsten requires internal Anthropic infrastructure
    return false
  },
  isReadOnly() {
    return false
  },
  isConcurrencySafe() {
    return false
  },
  async description() {
    return 'Execute commands in a remote Tungsten sandbox environment.'
  },
  async prompt() {
    return 'Execute commands in a remote Tungsten sandbox.'
  },
  renderToolUseMessage(input) {
    return null
  },
  mapToolResultToToolResultBlockParam(output, toolUseID) {
    return {
      tool_use_id: toolUseID,
      type: 'tool_result',
      content: typeof output === 'string' ? output : JSON.stringify(output),
    }
  },
  async call(_args, _context) {
    return {
      data: 'Tungsten tool is not available in the restored build.',
    }
  },
})

/**
 * Clear any cached Tungsten session state.
 * Called by commands/clear/caches.ts via dynamic import().
 */
// @ts-expect-error — adding static method to the built tool object
TungstenTool.clearCache = async function clearCache(): Promise<void> {
  // No-op in restored build — no sessions to clear.
}

/**
 * Check whether a Tungsten session is currently active.
 */
// @ts-expect-error — adding static method to the built tool object
TungstenTool.isSessionActive = function isSessionActive(): boolean {
  return false
}
