# Banking app

Use Node.js 24 and npm. Run `npm ci`, then `npm start` for local development.
Set `ACCOUNTS_API_KEY` only in the server process environment. The local Vite
server listens on 127.0.0.1 and returns 503 for accounts if the key is absent.
Never use a VITE_ or REACT_APP_ prefix for credentials.

For production, serve the output of `npm run build` and provide an authenticated,
authorized GET /api/accounts endpoint on the same origin. Store the replacement
key on that server. Return JSON with an array in body.accounts. The development
middleware is not included in the browser bundle. Run `npm test` for the UI test.
