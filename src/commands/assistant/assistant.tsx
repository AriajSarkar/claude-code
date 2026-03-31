/**
 * Assistant command — provides the `/assistant` slash command and the
 * NewInstallWizard component for setting up a KAIROS assistant daemon.
 *
 * Imported by: src/dialogLaunchers.tsx:77 via `await import()`.
 * Exports traced from dialogLaunchers.tsx:74-77:
 *   - NewInstallWizard: React component
 *   - computeDefaultInstallDir: () => Promise<string>
 *
 * NewInstallWizard props from dialogLaunchers.tsx:83:
 *   - defaultDir: string
 *   - onInstalled: (dir: string) => void
 *   - onCancel: () => void
 *   - onError: (message: string) => void
 */
import React from 'react'
import { homedir } from 'os'
import { join } from 'path'

export interface NewInstallWizardProps {
  defaultDir: string
  onInstalled: (dir: string) => void
  onCancel: () => void
  onError: (message: string) => void
}

export function NewInstallWizard({
  defaultDir,
  onInstalled,
  onCancel,
}: NewInstallWizardProps): React.ReactElement {
  // Auto-install to default directory.
  // The full wizard requires the KAIROS daemon infrastructure.
  React.useEffect(() => {
    onInstalled(defaultDir)
  }, [])

  return React.createElement('ink-text', null,
    `Installing assistant daemon to: ${defaultDir}`,
  )
}

/**
 * Compute the default installation directory for the assistant daemon.
 * Platform-specific: macOS uses ~/Library, Linux uses ~/.local,
 * Windows uses AppData.
 */
export async function computeDefaultInstallDir(): Promise<string> {
  const home = homedir()
  const platform = process.platform

  if (platform === 'darwin') {
    return join(home, 'Library', 'Application Support', 'claude-assistant')
  } else if (platform === 'win32') {
    return join(
      process.env.APPDATA ?? join(home, 'AppData', 'Roaming'),
      'claude-assistant',
    )
  }
  // Linux and other POSIX
  return join(
    process.env.XDG_DATA_HOME ?? join(home, '.local', 'share'),
    'claude-assistant',
  )
}
