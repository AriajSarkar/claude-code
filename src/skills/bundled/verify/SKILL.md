---
name: verify
description: Verify a code change does what it should by running the app.
---

# Verify Skill

Verify code changes by running the application and checking that the behavior
matches expectations. This skill helps ensure correctness by:

1. **Building** the project to catch compile-time errors
2. **Running** relevant tests to verify functional correctness
3. **Exercising** the changed code path to confirm runtime behavior
4. **Checking** for regressions in related functionality

## Usage

When asked to verify a code change:

1. Identify the appropriate build/test commands for the project
2. Run `bash` to build and test the changed code
3. If the project is a server, start it and make test requests
4. If the project is a CLI, run it with representative inputs
5. Report any failures with actionable details

## Guidelines

- Prefer the project's existing test infrastructure over ad-hoc verification
- Run the smallest set of tests that covers the change
- If no tests exist, create a minimal test case
- Always check for type errors and lint issues
- Report results clearly: what was tested, what passed, what failed
