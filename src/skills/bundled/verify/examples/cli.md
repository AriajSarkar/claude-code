# CLI Verification Example

For a CLI tool like a code formatter:

```bash
# Build the project
npm run build

# Run on a sample file
echo 'const x=1' | ./bin/format --stdin

# Run the test suite
npm test

# Check for regressions
npm run lint
```

Key checks:
- Exit code is 0 for valid input
- Output matches expected format
- Error messages are helpful for invalid input
- Performance hasn't regressed significantly
