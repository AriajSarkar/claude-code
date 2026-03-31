/**
 * SDK runtime types — non-serializable types with methods, callbacks,
 * and generics. Used by the Agent SDK (agentSdkTypes.ts).
 *
 * All imports from this file in agentSdkTypes.ts are traced below.
 */

import type { UUID } from 'crypto'
import type {
  SDKMessage,
  SDKResultMessage,
  SDKSessionInfo,
  SDKUserMessage,
} from './coreTypes.generated.js'

// Re-export for convenience
export type { SDKMessage, SDKResultMessage, SDKSessionInfo, SDKUserMessage }

/**
 * Any Zod raw shape — used as the generic constraint for
 * `tool<Schema extends AnyZodRawShape>(...)`.
 */
export type AnyZodRawShape = Record<string, unknown>

/**
 * Infer the output type from a Zod raw shape.
 * This is a simplified placeholder — the real shape relies on
 * z.infer but SDK callers only need the structural constraint.
 */
export type InferShape<T> = T extends Record<string, unknown>
  ? { [K in keyof T]: unknown }
  : never

export type EffortLevel = 'low' | 'medium' | 'high' | 'max'

/**
 * Options for `query()`.
 */
export interface Options {
  model?: string
  maxTokens?: number
  maxTurns?: number
  systemPrompt?: string | string[]
  appendSystemPrompt?: string
  enableRemoteControl?: boolean
  signal?: AbortSignal
  taskBudget?: { total: number; remaining?: number }
  allowedTools?: string[]
  disallowedTools?: string[]
  permissionMode?: string
  cwd?: string
  /** @deprecated Use thinking config instead */
  maxThinkingTokens?: number
  verbose?: boolean
  outputFormat?: { type: 'json_schema'; schema: Record<string, unknown> }
  tools?: Array<SdkMcpToolDefinition>
  mcpServers?: Array<McpSdkServerConfigWithInstance>
  plugins?: Array<{ type: 'local'; path: string }>
  replayUserMessages?: boolean
  /** @alpha */
  promptSuggestions?: number | boolean
}

/**
 * @internal
 * Extended options for internal SDK callers (headless, daemon).
 */
export interface InternalOptions extends Options {
  /** @internal */
  _internal?: boolean
  /** @internal Cowork session sharing key */
  contextShareKey?: string
  /** @internal Query source for analytics */
  querySource?: string
}

/**
 * Handle returned by query() — async iterable of SDK messages.
 */
export interface Query {
  [Symbol.asyncIterator](): AsyncIterator<SDKMessage>
  abort(): void
  result: Promise<SDKResultMessage>
}

/**
 * @internal
 */
export interface InternalQuery extends Query {
  /** @internal */
  _internalState?: unknown
}

/**
 * @alpha V2 session handle
 */
export interface SDKSession {
  id: string
  send(message: string | SDKUserMessage): Promise<SDKResultMessage>
  messages(): AsyncGenerator<SDKMessage>
  abort(): void
  close(): Promise<void>
}

/** @alpha */
export interface SDKSessionOptions {
  model?: string
  systemPrompt?: string | string[]
  dir?: string
  signal?: AbortSignal
  enableRemoteControl?: boolean
  maxTurns?: number
}

export interface SessionMessage {
  role: 'user' | 'assistant'
  content: string
  uuid: string
  parentUuid?: string
  timestamp: string
}

export interface ForkSessionOptions {
  dir?: string
  upToMessageId?: string
  title?: string
}

export interface ForkSessionResult {
  sessionId: string
}

export interface GetSessionInfoOptions {
  dir?: string
}

export interface GetSessionMessagesOptions {
  dir?: string
  limit?: number
  offset?: number
  includeSystemMessages?: boolean
}

export interface ListSessionsOptions {
  dir?: string
  limit?: number
  offset?: number
}

export interface SessionMutationOptions {
  dir?: string
}

/**
 * MCP server config with a live server instance — used by
 * createSdkMcpServer(). The `server` field holds the in-process
 * MCP Server object.
 */
export interface McpSdkServerConfigWithInstance {
  name: string
  version?: string
  server: unknown
}

/**
 * SDK tool definition for tools registered via tool().
 */
export interface SdkMcpToolDefinition<Schema = unknown> {
  name: string
  description: string
  inputSchema: Schema
  handler: (args: unknown, extra: unknown) => Promise<unknown>
  annotations?: unknown
  searchHint?: string
  alwaysLoad?: boolean
}
