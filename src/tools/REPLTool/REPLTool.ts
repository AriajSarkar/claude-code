/**
 * REPLTool — interactive REPL execution tool that wraps primitive tools
 * (FileRead, FileWrite, FileEdit, Glob, Grep, Bash, NotebookEdit, Agent)
 * inside a persistent REPL VM context.
 *
 * When REPL mode is enabled (isReplModeEnabled() from constants.ts),
 * the primitive tools are hidden from direct model use (REPL_ONLY_TOOLS)
 * and only accessible through this tool.
 *
 * Ant-only: guarded by `process.env.USER_TYPE === 'ant'` in tools.ts:232.
 * Uses buildTool() to satisfy the full Tool interface.
 */
import { z } from 'zod/v4'
import { buildTool } from '../../Tool.js'
import { lazySchema } from '../../utils/lazySchema.js'
import { REPL_TOOL_NAME } from './constants.js'

const inputSchema = lazySchema(() =>
  z.strictObject({
    code: z
      .string()
      .describe(
        'The code to execute in the REPL. Can use any of the primitive tools ' +
          '(read, write, edit, glob, grep, bash, notebook_edit) as functions.',
      ),
    language: z
      .enum(['python', 'javascript', 'typescript', 'bash'])
      .optional()
      .describe('The REPL language. Defaults to the session language.'),
  }),
)
type InputSchema = ReturnType<typeof inputSchema>

export const REPLTool = buildTool({
  name: REPL_TOOL_NAME,
  searchHint: 'batch code execution REPL virtual machine',
  maxResultSizeChars: 500_000,
  get inputSchema(): InputSchema {
    return inputSchema()
  },
  isEnabled() {
    // REPL mode requires ant build + isReplModeEnabled()
    return false
  },
  isReadOnly() {
    return false
  },
  isConcurrencySafe() {
    return false
  },
  isTransparentWrapper() {
    return true
  },
  async description() {
    return (
      'Execute code in a persistent REPL session. ' +
      'The REPL has access to file read/write/edit, glob, grep, bash, ' +
      'and notebook edit as built-in functions.'
    )
  },
  async prompt() {
    return 'Execute code using the REPL to perform batch operations efficiently.'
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
      data: 'REPL tool is not available in the restored build.',
    }
  },
})
