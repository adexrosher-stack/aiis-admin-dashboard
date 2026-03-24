// server.ts  ← must end with .ts
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { parse } from 'node:url';
import next from 'next';

const dev = process.env.NODE_ENV !== 'production';
const hostname = 'localhost';
const port = 3000;

// Modern Next.js: do NOT pass hostname/port here
const app = next({ dev });
const handle = app.getRequestHandler();

await app.prepare();

createServer(async (req: IncomingMessage, res: ServerResponse) => {
  try {
    // Safest: guard against undefined (though rare in practice)
    if (!req.url) {
      res.statusCode = 400;
      res.end('Bad Request');
      return;
    }

    const parsedUrl = parse(req.url, true);
    const { pathname, query } = parsedUrl;

    // Your custom routes
    if (pathname === '/a') {
      await app.render(req, res, '/a', query);
    } else if (pathname === '/b') {
      await app.render(req, res, '/b', query);
    } else {
      await handle(req, res, parsedUrl);
    }
  } catch (err) {
    console.error('Error occurred handling', req.url, err);
    res.statusCode = 500;
    res.end('internal server error');
  }
})
  .once('error', (err) => {
    console.error(err);
    process.exit(1);
  })
  .listen(port, hostname, () => {
    console.log(`> Ready on http://${hostname}:${port}`);
  });