#!/usr/bin/env bun
// Define MACRO globally before importing src/main.tsx
(globalThis as any).MACRO = {
  VERSION: "9.9.9-restored",
  VERSION_CHANGELOG: "Initial restored version."
};

import { main } from '../src/main.tsx';

process.env.USER_TYPE = process.env.USER_TYPE || 'user'; // ensure some required env vars if needed
main().catch(console.error);
