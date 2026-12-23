// `npm start`: runs the site and the /api/chat function together, without Vercel.
import { spawn, spawnSync } from 'node:child_process';
import http from 'node:http';

const API_PORT = 3333; // keep in step with proxy.conf.json

const built = spawnSync(
  process.execPath,
  ['node_modules/typescript/bin/tsc', '-p', 'tsconfig.api.json', '--outDir', '.dev-api'],
  { stdio: 'inherit' },
);
if (built.status !== 0) process.exit(built.status ?? 1);
const { default: handler } = await import('../.dev-api/api/chat.js');

http
  .createServer(async (req, res) => {
    if (req.url !== '/api/chat') return res.writeHead(404).end();

    let raw = '';
    for await (const chunk of req) {
      raw += chunk;
      if (raw.length > 100_000) return res.writeHead(413).end();
    }
    try {
      req.body = JSON.parse(raw);
    } catch {
      req.body = undefined;
    }

    // The two Vercel response helpers the handler uses.
    res.status = (code) => ((res.statusCode = code), res);
    res.json = (data) => (res.setHeader('Content-Type', 'application/json'), res.end(JSON.stringify(data)), res);
    await handler(req, res);
  })
  .listen(API_PORT, '127.0.0.1');

const ng = spawn(
  process.execPath,
  ['node_modules/@angular/cli/bin/ng.js', 'serve', '--proxy-config', 'proxy.conf.json', ...process.argv.slice(2)],
  { stdio: 'inherit' },
);
ng.on('exit', (code) => process.exit(code ?? 0));
