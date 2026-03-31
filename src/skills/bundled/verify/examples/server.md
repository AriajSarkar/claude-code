# Server Verification Example

For a web server or API:

```bash
# Build and start the server
npm run build
npm run start &
SERVER_PID=$!

# Wait for server to be ready
sleep 2

# Test the endpoint
curl -s http://localhost:3000/api/health | jq .

# Test the changed endpoint
curl -s -X POST http://localhost:3000/api/resource \
  -H 'Content-Type: application/json' \
  -d '{"name": "test"}' | jq .

# Run integration tests
npm run test:integration

# Clean up
kill $SERVER_PID
```

Key checks:
- Server starts without errors
- Health endpoint returns 200
- Changed endpoints return expected responses
- Error cases return appropriate status codes
- No memory leaks or unclosed handles
