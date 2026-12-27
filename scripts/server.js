const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 8080;
const ROOT = path.resolve(__dirname, '..');

const ALLOWED_EXACT = new Set([
  'index.html',
  'style.css',
  'app.js',
  'IE_RCA_4W1H_Fishbone_WI_Audit_CAPA_v2.html'
]);

const ALLOWED_VENDOR = new Set([
  'vendor/chart.umd.min.js',
  'vendor/lucide.min.js',
  'vendor/xlsx.full.min.js'
]);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
  const reqPath = decodeURIComponent((req.url || '/').split('?')[0]);
  const relPath = (reqPath === '/' ? 'index.html' : reqPath.replace(/^\/+/, '')).replace(/\\/g, '/');

  if (!ALLOWED_EXACT.has(relPath) && !ALLOWED_VENDOR.has(relPath)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('404 Not Found');
  }

  const filePath = path.resolve(ROOT, relPath);
  if (!filePath.startsWith(ROOT + path.sep) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('404 Not Found');
  }

  const ext = path.extname(filePath).toLowerCase();
  const headers = {
    'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
    'X-Content-Type-Options': 'nosniff'
  };
  if (ALLOWED_VENDOR.has(relPath)) {
    headers['Cache-Control'] = 'public, max-age=86400';
  }
  res.writeHead(200, headers);
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`IE RCA & CAPA Server running on http://0.0.0.0:${PORT}`);
});
