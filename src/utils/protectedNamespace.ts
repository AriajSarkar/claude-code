/**
 * Protected namespace check — determines whether the current k8s/COO
 * environment is a "protected" namespace that requires additional
 * permission guardrails.
 *
 * Imported by: src/utils/envUtils.ts:142 via conditional require()
 * behind `process.env.USER_TYPE === 'ant'`.
 *
 * Used for telemetry to measure auto-mode usage in sensitive environments.
 */

/**
 * Check whether the current Kubernetes namespace is protected.
 *
 * Protected namespaces are production, staging, and other sensitive
 * environments that require additional access controls. The check
 * examines k8s environment variables and COO (container orchestration)
 * signals.
 *
 * In the restored build, this always returns false — the namespace
 * allowlist and k8s detection are internal to Anthropic infrastructure.
 *
 * @returns true if running in a protected namespace
 */
export function checkProtectedNamespace(): boolean {
  // Check for Kubernetes namespace indicators
  const namespace = process.env.KUBERNETES_NAMESPACE
    ?? process.env.K8S_NAMESPACE
    ?? process.env.POD_NAMESPACE

  if (!namespace) {
    // No k8s signals detected — laptop/local dev
    return false
  }

  // In ant builds, this would check against an internal allowlist
  // of open namespaces (homespace, personal dev, etc.) and return
  // true for everything else (production, staging, etc.).
  return false
}
