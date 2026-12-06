// Servidor estático local para testes. Aplica os cabeçalhos definidos em vercel.json
// (para que os testes validem a configuração real) e NÃO depende de nenhum pacote externo.
const http = require('http'), fs = require('fs'), path = require('path');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.jfif': 'image/jpeg', '.otf': 'font/otf', '.txt': 'text/plain; charset=utf-8' };

function headersFromVercel(siteDir) {
  try {
    const cfg = JSON.parse(fs.readFileSync(path.join(siteDir, 'vercel.json'), 'utf8'));
    return (cfg.headers || []).flatMap(r => r.headers || []);
  } catch { return []; }
}

function start(siteDir, { tamper } = {}) {
  const extra = headersFromVercel(siteDir);
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]);
    if (p.endsWith('/')) p += 'index.html';
    const file = path.normalize(path.join(siteDir, p));
    if (!file.startsWith(siteDir) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404, { 'content-type': 'text/plain' }); return res.end('not found'); }
    const h = { 'content-type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream' };
    for (const { key, value } of extra) h[key] = value;
    let body = fs.readFileSync(file);
    if (tamper && tamper[path.basename(file)]) body = Buffer.concat([body, Buffer.from('\n' + tamper[path.basename(file)])]);
    res.writeHead(200, h); res.end(body);
  });
  return new Promise(ok => server.listen(0, '127.0.0.1', () => ok({ server, base: 'http://127.0.0.1:' + server.address().port })));
}
module.exports = { start, headersFromVercel };
