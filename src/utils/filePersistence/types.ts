/**
 * File persistence types — shared by filePersistence.ts and outputsScanner.ts.
 *
 * Imported by: src/utils/filePersistence/filePersistence.ts:37
 */

/** Timestamp marking the start of a tool execution turn. */
export type TurnStartTime = number

/** Information about a successfully persisted file. */
export interface PersistedFile {
  filename: string
  file_id: string
}

/** Information about a failed file persistence attempt. */
export interface FailedPersistence {
  filename: string
  error: string
}

/** Event data emitted when file persistence completes. */
export interface FilesPersistedEventData {
  files: PersistedFile[]
  failed: FailedPersistence[]
}

/** Subdirectory under the session directory where outputs are stored. */
export const OUTPUTS_SUBDIR = 'outputs' as const

/** Maximum number of files to persist in a single turn. */
export const FILE_COUNT_LIMIT = 100

/** Default concurrency for parallel file uploads. */
export const DEFAULT_UPLOAD_CONCURRENCY = 5
