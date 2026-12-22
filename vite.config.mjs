import { defineConfig } from 'vitest/config';

export default defineConfig({
  base: '/',
  server: { host: '127.0.0.1', port: 3000, cors: false },
  plugins: [{
    name: 'local-accounts-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url !== '/api/accounts') return next();
        if (req.method !== 'GET') return res.writeHead(405).end();
        const key = process.env.ACCOUNTS_API_KEY;
        if (!key) return res.writeHead(503).end('Accounts API not configured');
        try {
          const upstream = await fetch(
            'https://vhmfz744o2.execute-api.eu-west-2.amazonaws.com/dev/data',
            {
              headers: { 'X-API-Key': key, Accept: 'application/json' },
              redirect: 'error',
              signal: AbortSignal.timeout(10000),
            },
          );
          if (!upstream.ok) return res.writeHead(502).end();
          const body = await upstream.json();
          res.writeHead(200, {
            'Content-Type': 'application/json',
            'Cache-Control': 'no-store',
          }).end(JSON.stringify(body));
        } catch {
          res.writeHead(502).end();
        }
      });
    },
  }],
  build: { outDir: 'build' },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.js'],
  },
});
