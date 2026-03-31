/**
 * Keyboard modifier key detection — native implementation.
 *
 * This module provides low-level access to the keyboard modifier state
 * (Shift, Ctrl, Alt, Meta/Cmd). The original implementation uses a native
 * addon (N-API) for real-time polling of modifier key state.
 *
 * In the restored build, this is a pure-TypeScript implementation that
 * uses process-level signals to detect modifiers. For accurate modifier
 * detection, a native Rust implementation via napi-rs should be added.
 *
 * Re-exported by: node_modules/modifiers-napi/index.ts
 */

export type ModifierKeys = {
  shift: boolean
  ctrl: boolean
  alt: boolean
  meta: boolean
}

/**
 * Get the current state of all modifier keys.
 *
 * Returns an object indicating which modifier keys are currently pressed.
 * In the pure-TS fallback, this always returns all-false since we can't
 * poll raw keyboard state without a native addon.
 */
export function getModifiers(): ModifierKeys {
  return {
    shift: false,
    ctrl: false,
    alt: false,
    meta: false,
  }
}

/**
 * Check if a specific modifier key is currently pressed.
 *
 * @param modifier - The modifier to check: 'shift', 'ctrl', 'alt', or 'meta'
 * @returns true if the modifier is pressed
 */
export function isModifierPressed(
  modifier: keyof ModifierKeys,
): boolean {
  return getModifiers()[modifier]
}

/**
 * Pre-warm the native addon. In the native implementation, this
 * initializes the event loop integration. In the TS fallback, this
 * is a no-op.
 */
export function prewarm(): void {
  // No-op in pure-TS fallback
}
