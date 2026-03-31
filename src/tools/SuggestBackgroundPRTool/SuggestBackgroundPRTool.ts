/**
 * SuggestBackgroundPRTool — suggests creating a background pull request
 * for the current changes. Ant-only feature.
 *
 * Imported by tools.ts:22 via `require().SuggestBackgroundPRTool`
 * behind `process.env.USER_TYPE === 'ant'` guard.
 */
import { z } from 'zod/v4'
import { buildTool } from '../../Tool.js'
import { lazySchema } from '../../utils/lazySchema.js'

const inputSchema = lazySchema(() =>
  z.strictObject({
    title: z.string().describe('The title for the background PR.'),
    description: z
      .string()
      .optional()
      .describe('Optional description for the PR body.'),
  }),
)
type InputSchema = ReturnType<typeof inputSchema>

export const SuggestBackgroundPRTool = buildTool({
  name: 'SuggestBackgroundPR',
  searchHint: 'create background pull request suggestion',
  maxResultSizeChars: 10_000,
  get inputSchema(): InputSchema {
    return inputSchema()
  },
  isEnabled() {
    return false
  },
  isReadOnly() {
    return true
  },
  isConcurrencySafe() {
    return true
  },
  async description() {
    return 'Suggest creating a background pull request for the current changes.'
  },
  async prompt() {
    return 'Suggest creating a background PR when changes are ready for review.'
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
    return { data: 'Background PR suggestion is not available.' }
  },
})
