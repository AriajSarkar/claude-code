/**
 * agents-platform command — Anthropic internal command for managing
 * agents on the internal platform.
 *
 * Imported by: src/commands.ts:50 via `require().default` behind
 * `process.env.USER_TYPE === 'ant'` guard.
 */
import type { Command } from '../../types/command.js'

const agentsPlatform: Command = {
  type: 'local',
  name: 'agents-platform',
  description: 'Manage agents platform deployments (internal)',
  isEnabled: () => process.env.USER_TYPE === 'ant',
  source: 'builtin',
  async call() {
    return {
      type: 'local' as const,
      resultForAssistant: 'Agents platform management is not available.',
    }
  },
  userFacingName() {
    return 'agents-platform'
  },
}

export default agentsPlatform
