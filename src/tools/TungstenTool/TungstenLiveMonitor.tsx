/**
 * TungstenLiveMonitor — inline status component shown in the REPL
 * (screens/REPL.tsx:270) when a Tungsten remote session is active.
 *
 * Displays session health, latency, and idle-timeout warnings.
 * Since Tungsten is disabled in the restored build, this renders null.
 */
import React from 'react'

export function TungstenLiveMonitor(): React.ReactElement | null {
  // No active Tungsten sessions in restored build
  return null
}
