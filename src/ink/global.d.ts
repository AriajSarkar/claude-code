/**
 * Ambient type declarations for the custom Ink renderer.
 * Imported by ink/components/Box.tsx and ink/components/ScrollBox.tsx
 * for custom JSX element types and markdown module declarations.
 */

declare namespace JSX {
  interface IntrinsicElements {
    'ink-box': Record<string, unknown>
    'ink-text': Record<string, unknown>
    'ink-virtual-text': Record<string, unknown>
    'ink-link': Record<string, unknown>
  }
}

/** Bun's text loader inlines .md files as strings at build time. */
declare module '*.md' {
  const content: string
  export default content
}
