/**
 * React DevTools integration for the custom Ink renderer.
 *
 * The reconciler (reconciler.ts:36) conditionally `void import('./devtools.js')`
 * when NODE_ENV === 'development'. This module connects the Ink reconciler
 * to a standalone React DevTools instance via react-devtools-core.
 *
 * In the restored build, react-devtools-core is not required, so this
 * is a no-op. The dynamic import in reconciler.ts is wrapped in try/catch
 * that handles ERR_MODULE_NOT_FOUND gracefully.
 */

try {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { connectToDevTools } = require('react-devtools-core') as {
    connectToDevTools: (opts: { host?: string; port?: number }) => void
  }
  connectToDevTools({ host: 'localhost', port: 8097 })
} catch {
  // react-devtools-core is not installed — harmless.
  // reconciler.ts prints a helpful install message for this case.
}
