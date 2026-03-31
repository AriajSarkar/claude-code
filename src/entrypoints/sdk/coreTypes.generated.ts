/**
 * Auto-generated SDK core types derived from the Zod schemas in coreSchemas.ts.
 *
 * Generated via: bun scripts/generate-sdk-types.ts
 * Source of truth: src/entrypoints/sdk/coreSchemas.ts
 *
 * This file is manually maintained for the restored build — the generation
 * script is not available. Types must stay in sync with coreSchemas.ts.
 */

// --- External type references (placeholders in schemas for SDK types) ---
import type { MessageParam as APIUserMessage } from '@anthropic-ai/sdk/resources/messages.mjs'
import type { Message as APIAssistantMessage } from '@anthropic-ai/sdk/resources/messages.mjs'
import type { RawMessageStreamEvent } from '@anthropic-ai/sdk/resources/messages.mjs'
import type { UUID } from 'crypto'

// --- Re-export from coreSchemas for runtime schema access ---
export type { UUID }

// ============================================================================
// Usage & Model Types
// ============================================================================
export type ModelUsage = {
  inputTokens: number
  outputTokens: number
  cacheReadInputTokens: number
  cacheCreationInputTokens: number
  webSearchRequests: number
  costUSD: number
  contextWindow: number
  maxOutputTokens: number
}

export type NonNullableUsage = {
  [K in keyof ModelUsage]: NonNullable<ModelUsage[K]>
}

// ============================================================================
// Output Format Types
// ============================================================================
export type OutputFormatType = 'json_schema'

export type JsonSchemaOutputFormat = {
  type: 'json_schema'
  schema: Record<string, unknown>
}

export type OutputFormat = JsonSchemaOutputFormat

// ============================================================================
// Config Types
// ============================================================================
export type ApiKeySource = 'user' | 'project' | 'org' | 'temporary' | 'oauth'
export type ConfigScope = 'local' | 'user' | 'project'
export type SdkBeta = 'context-1m-2025-08-07'

export type ThinkingAdaptive = { type: 'adaptive' }
export type ThinkingEnabled = { type: 'enabled'; budgetTokens?: number }
export type ThinkingDisabled = { type: 'disabled' }
export type ThinkingConfig = ThinkingAdaptive | ThinkingEnabled | ThinkingDisabled

// ============================================================================
// MCP Server Types
// ============================================================================
export type McpStdioServerConfig = {
  type?: 'stdio'
  command: string
  args?: string[]
  env?: Record<string, string>
}

export type McpSSEServerConfig = {
  type: 'sse'
  url: string
  headers?: Record<string, string>
}

export type McpHttpServerConfig = {
  type: 'http'
  url: string
  headers?: Record<string, string>
}

export type McpSdkServerConfig = {
  type: 'sdk'
  name: string
}

export type McpServerConfigForProcessTransport =
  | McpStdioServerConfig
  | McpSSEServerConfig
  | McpHttpServerConfig
  | McpSdkServerConfig

export type McpClaudeAIProxyServerConfig = {
  type: 'claudeai-proxy'
  url: string
  id: string
}

export type McpServerStatusConfig =
  | McpServerConfigForProcessTransport
  | McpClaudeAIProxyServerConfig

export type McpServerStatus = {
  name: string
  status: 'connected' | 'failed' | 'needs-auth' | 'pending' | 'disabled'
  serverInfo?: { name: string; version: string }
  error?: string
  config?: McpServerStatusConfig
  scope?: string
  tools?: Array<{
    name: string
    description?: string
    annotations?: {
      readOnly?: boolean
      destructive?: boolean
      openWorld?: boolean
    }
  }>
  capabilities?: { experimental?: Record<string, unknown> }
}

export type McpSetServersResult = {
  added: string[]
  removed: string[]
  errors: Record<string, string>
}

// ============================================================================
// Permission Types
// ============================================================================
export type PermissionUpdateDestination =
  | 'userSettings'
  | 'projectSettings'
  | 'localSettings'
  | 'session'
  | 'cliArg'

export type PermissionBehavior = 'allow' | 'deny' | 'ask'

export type PermissionRuleValue = {
  toolName: string
  ruleContent?: string
}

export type PermissionUpdate =
  | { type: 'addRules'; rules: PermissionRuleValue[]; behavior: PermissionBehavior; destination: PermissionUpdateDestination }
  | { type: 'replaceRules'; rules: PermissionRuleValue[]; behavior: PermissionBehavior; destination: PermissionUpdateDestination }
  | { type: 'removeRules'; rules: PermissionRuleValue[]; behavior: PermissionBehavior; destination: PermissionUpdateDestination }
  | { type: 'setMode'; mode: PermissionMode; destination: PermissionUpdateDestination }
  | { type: 'addDirectories'; directories: string[]; destination: PermissionUpdateDestination }
  | { type: 'removeDirectories'; directories: string[]; destination: PermissionUpdateDestination }

export type PermissionDecisionClassification =
  | 'user_temporary'
  | 'user_permanent'
  | 'user_reject'

export type PermissionResult =
  | {
      behavior: 'allow'
      updatedInput?: Record<string, unknown>
      updatedPermissions?: PermissionUpdate[]
      toolUseID?: string
      decisionClassification?: PermissionDecisionClassification
    }
  | {
      behavior: 'deny'
      message: string
      interrupt?: boolean
      toolUseID?: string
      decisionClassification?: PermissionDecisionClassification
    }

export type PermissionMode =
  | 'default'
  | 'acceptEdits'
  | 'bypassPermissions'
  | 'plan'
  | 'dontAsk'

// ============================================================================
// Hook Types
// ============================================================================
export type HookEvent = typeof import('./coreTypes.js').HOOK_EVENTS[number]
export type ExitReason = typeof import('./coreTypes.js').EXIT_REASONS[number]

// ============================================================================
// SDK Message Types
// ============================================================================
export type SDKAssistantMessageError =
  | 'authentication_failed'
  | 'billing_error'
  | 'rate_limit'
  | 'invalid_request'
  | 'server_error'
  | 'unknown'
  | 'max_output_tokens'

export type SDKStatus = 'compacting' | null

export type SDKUserMessage = {
  type: 'user'
  message: APIUserMessage
  parent_tool_use_id: string | null
  isSynthetic?: boolean
  tool_use_result?: unknown
  priority?: 'now' | 'next' | 'later'
  timestamp?: string
  uuid?: UUID
  session_id?: string
}

export type SDKUserMessageReplay = SDKUserMessage & {
  uuid: UUID
  session_id: string
  isReplay: true
}

export type SDKAssistantMessage = {
  type: 'assistant'
  message: APIAssistantMessage
  parent_tool_use_id: string | null
  error?: SDKAssistantMessageError
  uuid: UUID
  session_id: string
}

export type SDKPermissionDenial = {
  tool_name: string
  tool_use_id: string
  tool_input: Record<string, unknown>
}

export type SDKRateLimitInfo = {
  status: 'allowed' | 'allowed_warning' | 'rejected'
  resetsAt?: number
  rateLimitType?: 'five_hour' | 'seven_day' | 'seven_day_opus' | 'seven_day_sonnet' | 'overage'
  utilization?: number
  overageStatus?: 'allowed' | 'allowed_warning' | 'rejected'
  overageResetsAt?: number
  overageDisabledReason?: string
  isUsingOverage?: boolean
  surpassedThreshold?: number
}

export type FastModeState = 'off' | 'cooldown' | 'on'

export type SDKResultSuccess = {
  type: 'result'
  subtype: 'success'
  duration_ms: number
  duration_api_ms: number
  is_error: boolean
  num_turns: number
  result: string
  stop_reason: string | null
  total_cost_usd: number
  usage: NonNullableUsage
  modelUsage: Record<string, ModelUsage>
  permission_denials: SDKPermissionDenial[]
  structured_output?: unknown
  fast_mode_state?: FastModeState
  uuid: UUID
  session_id: string
}

export type SDKResultError = {
  type: 'result'
  subtype: 'error_during_execution' | 'error_max_turns' | 'error_max_budget_usd' | 'error_max_structured_output_retries'
  duration_ms: number
  duration_api_ms: number
  is_error: boolean
  num_turns: number
  stop_reason: string | null
  total_cost_usd: number
  usage: NonNullableUsage
  modelUsage: Record<string, ModelUsage>
  permission_denials: SDKPermissionDenial[]
  errors: string[]
  fast_mode_state?: FastModeState
  uuid: UUID
  session_id: string
}

export type SDKResultMessage = SDKResultSuccess | SDKResultError

export type SDKSystemMessage = {
  type: 'system'
  subtype: 'init'
  agents?: string[]
  apiKeySource: ApiKeySource
  betas?: string[]
  claude_code_version: string
  cwd: string
  tools: string[]
  mcp_servers: Array<{ name: string; status: string }>
  model: string
  permissionMode: PermissionMode
  slash_commands: string[]
  output_style: string
  skills: string[]
  plugins: Array<{ name: string; path: string; source?: string }>
  fast_mode_state?: FastModeState
  uuid: UUID
  session_id: string
}

export type SDKPartialAssistantMessage = {
  type: 'stream_event'
  event: RawMessageStreamEvent
  parent_tool_use_id: string | null
  uuid: UUID
  session_id: string
}

export type SDKCompactBoundaryMessage = {
  type: 'system'
  subtype: 'compact_boundary'
  compact_metadata: {
    trigger: 'manual' | 'auto'
    pre_tokens: number
    preserved_segment?: {
      head_uuid: UUID
      anchor_uuid: UUID
      tail_uuid: UUID
    }
  }
  uuid: UUID
  session_id: string
}

export type SDKStatusMessage = {
  type: 'system'
  subtype: 'status'
  status: SDKStatus
  permissionMode?: PermissionMode
  uuid: UUID
  session_id: string
}

export type SDKSessionInfo = {
  sessionId: string
  summary: string
  lastModified: number
  fileSize?: number
  customTitle?: string
  firstPrompt?: string
  gitBranch?: string
  cwd?: string
  tag?: string
  createdAt?: number
}

// Union of all possible SDK messages
export type SDKMessage =
  | SDKAssistantMessage
  | SDKUserMessage
  | SDKUserMessageReplay
  | SDKResultMessage
  | SDKSystemMessage
  | SDKPartialAssistantMessage
  | SDKCompactBoundaryMessage
  | SDKStatusMessage

// ============================================================================
// Skill/Command Types
// ============================================================================
export type SlashCommand = {
  name: string
  description: string
  argumentHint: string
}

export type AgentInfo = {
  name: string
  description: string
  model?: string
}

export type ModelInfo = {
  value: string
  displayName: string
  description: string
  supportsEffort?: boolean
  supportedEffortLevels?: Array<'low' | 'medium' | 'high' | 'max'>
  supportsAdaptiveThinking?: boolean
  supportsFastMode?: boolean
  supportsAutoMode?: boolean
}

export type AccountInfo = {
  email?: string
  organization?: string
  subscriptionType?: string
  tokenSource?: string
  apiKeySource?: string
  apiProvider?: 'firstParty' | 'bedrock' | 'vertex' | 'foundry'
}

// ============================================================================
// Agent Definition Types
// ============================================================================
export type AgentMcpServerSpec =
  | string
  | Record<string, McpServerConfigForProcessTransport>

export type AgentDefinition = {
  description: string
  tools?: string[]
  disallowedTools?: string[]
  prompt: string
  model?: string
  mcpServers?: AgentMcpServerSpec[]
  criticalSystemReminder_EXPERIMENTAL?: string
  skills?: string[]
  initialPrompt?: string
  maxTurns?: number
  background?: boolean
  memory?: 'user' | 'project' | 'local'
  effort?: 'low' | 'medium' | 'high' | 'max' | number
  permissionMode?: PermissionMode
}

// ============================================================================
// Settings Types
// ============================================================================
export type SettingSource = 'user' | 'project' | 'local'

export type SdkPluginConfig = {
  type: 'local'
  path: string
}

// ============================================================================
// Rewind Types
// ============================================================================
export type RewindFilesResult = {
  canRewind: boolean
  error?: string
  filesChanged?: string[]
  insertions?: number
  deletions?: number
}

// ============================================================================
// Hook Input/Output Types
// ============================================================================
export type BaseHookInput = {
  session_id: string
  transcript_path: string
  cwd: string
  permission_mode?: string
  agent_id?: string
  agent_type?: string
}

export type PromptRequestOption = {
  key: string
  label: string
  description?: string
}

export type PromptRequest = {
  prompt: string
  message: string
  options: PromptRequestOption[]
}

export type PromptResponse = {
  prompt_response: string
  selected: string
}
