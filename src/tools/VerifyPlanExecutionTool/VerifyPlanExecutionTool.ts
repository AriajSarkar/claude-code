/**
 * VerifyPlanExecutionTool — verifies that planned edits were correctly
 * applied by diffing the current file state against the plan.
 *
 * Imported by tools.ts:93 via conditional require() behind
 * `process.env.CLAUDE_CODE_VERIFY_PLAN === 'true'`.
 */
import { z } from 'zod/v4'
import { buildTool } from '../../Tool.js'
import { lazySchema } from '../../utils/lazySchema.js'

const inputSchema = lazySchema(() =>
  z.strictObject({
    files: z
      .array(z.string())
      .optional()
      .describe('Optional list of file paths to verify. If omitted, verifies all planned files.'),
  }),
)
type InputSchema = ReturnType<typeof inputSchema>

export const VerifyPlanExecutionTool = buildTool({
  name: 'VerifyPlanExecution',
  searchHint: 'verify planned code edits diff check',
  maxResultSizeChars: 50_000,
  get inputSchema(): InputSchema {
    return inputSchema()
  },
  isEnabled() {
    return process.env.CLAUDE_CODE_VERIFY_PLAN === 'true'
  },
  isReadOnly() {
    return true
  },
  isConcurrencySafe() {
    return true
  },
  async description() {
    return 'Verify that planned file edits have been correctly applied.'
  },
  async prompt() {
    return 'Verify plan execution by comparing current file state against the planned changes.'
  },
  renderToolUseMessage() {
    return null
  },
  mapToolResultToToolResultBlockParam(output, toolUseID) {
    return {
      tool_use_id: toolUseID,
      type: 'tool_result',
      content: typeof output === 'string' ? output : JSON.stringify(output),
    }
  },
  async call() {
    return { data: 'Plan verification is not available in the restored build.' }
  },
})
