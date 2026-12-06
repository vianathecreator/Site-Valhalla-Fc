// Testes estáticos e unitários — usam apenas módulos nativos do Node (nenhuma dependência).
// Uso: node --test tests/*.test.js
const test = require('node:test'), assert = require('node:assert/strict');
const fs = require('fs'), path = require('path'), vm = require('vm');
const SITE = path.resolve(process.env.SITE_DIR || path.join(__dirname, '..', 'Valhalla-site'));
const ROOT = path.dirname(SITE);
const read = f => fs.readFileSync(path.join(SITE, f), 'utf8');
const htmls = fs.readdirSync(SITE).filter(f => f.endsWith('.html'));
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const hasSeg = fs.existsSync(path.join(SITE, 'seguranca.js'));
const seg = hasSeg ? require(path.join(SITE, 'seguranca.js')) : null;

// ---------- Configuração de cabeçalhos ----------
test('vercel.json: cabeçalhos de segurança e CSP compatível com AdSense', () => {
  const cfg = JSON.parse(fs.readFileSync(path.join(SITE, 'vercel.json'), 'utf8'));
  const h = Object.fromEntries(cfg.headers.flatMap(r => r.headers).map(x => [x.key.toLowerCase(), x.value]));
  for (const k of ['content-security-policy', 'strict-transport-security', 'x-content-type-options', 'x-frame-options', 'referrer-policy', 'permissions-policy', 'cross-origin-opener-policy']) assert.ok(h[k], 'falta ' + k);
  assert.equal(h['x-content-type-options'], 'nosniff');
  assert.match(h['strict-transport-security'], /max-age=(\d+)/); assert.ok(+h['strict-transport-security'].match(/max-age=(\d+)/)[1] >= 31536000);
  const csp = Object.fromEntries(h['content-security-policy'].split(';').map(d => d.trim().split(/\s+/)).map(([k, ...v]) => [k, v]));
  assert.deepEqual(csp['object-src'], ["'none'"]); assert.deepEqual(csp['base-uri'], ["'self'"]);
  assert.deepEqual(csp['frame-ancestors'], ["'self'"]); assert.deepEqual(csp['form-action'], ["'self'"]);
  assert.ok('upgrade-insecure-requests' in csp);
  // AdSense precisa de scripts/frames/imagens https (Google desaconselha lista fixa de domínios) e de unsafe-inline/eval no script-src.
  for (const k of ['script-src', 'frame-src', 'img-src']) assert.ok(csp[k].includes('https:'), k + ' precisa permitir https: para o AdSense');
  assert.ok(!Object.values(csp).some(v => v.includes('http:')), 'CSP não deve permitir http:');
  assert.ok(!Object.values(csp).some(v => v.includes('*')), 'CSP não deve usar curinga *');
  assert.ok(!/camera=\(\*\)|geolocation=\(\*\)/.test(h['permissions-policy']));
});

test('ads.txt presente com o ID de editor já usado nas páginas', () => {
  const ads = read('ads.txt').trim();
  assert.match(ads, /^google\.com, pub-\d+, DIRECT, f08c47fec0942fa0$/);
  const pub = ads.match(/pub-\d+/)[0];
  for (const f of htmls.filter(f => f !== 'torcedor.html')) assert.ok(read(f).includes('ca-' + pub), f + ' deve usar o mesmo ID do ads.txt');
});

// ---------- HTML ----------
test('HTML: sem scripts inline, sem manipuladores on*=, sem javascript:', () => {
  for (const f of htmls) {
    const s = read(f);
    assert.ok(!/\son[a-z]+\s*=/i.test(s), f + ': manipulador inline (on*=)');
    assert.ok(!/javascript:/i.test(s), f + ': javascript:');
    for (const m of s.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) { assert.match(m[1], /\bsrc=/, f + ': <script> inline'); assert.equal(m[2].trim(), '', f + ': conteúdo inline'); }
  }
});
test('HTML: únicos scripts externos permitidos são do AdSense; nada de http:// (conteúdo misto)', () => {
  for (const f of htmls) {
    const s = read(f);
    for (const m of s.matchAll(/<script[^>]+src="([^"]+)"/gi)) if (/^(https?:)?\/\//.test(m[1])) assert.match(m[1], /^https:\/\/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js\?client=ca-pub-\d+$/, f + ': script externo inesperado ' + m[1]);
    assert.ok(!/(src|href)\s*=\s*"http:\/\//i.test(s), f + ': URL http://');
  }
});
test('Links target="_blank" sempre com rel="noopener" (HTML e JS)', () => {
  for (const f of [...htmls, 'script.js', 'estatisticas.js']) {
    for (const m of read(f).matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) assert.match(m[0], /rel="[^"]*noopener/, f + ': ' + m[0].slice(0, 80));
  }
});
test('Nenhuma interpolação de dado em innerHTML sem escape (script.js e estatisticas.js)', () => {
  // Interpolações permitidas sem H(): constantes/helpers que já devolvem HTML seguro ou números calculados.
  const OK = /^(vesc|esc\(\w+\)|placar\(\w+\)|res\(\w+\)|NR\[res\(\w+\)\]|linhas|cardJogo|ps\.length|mais \? '\+' : ''|tipo === 'gols' && p\.minimo \? '\+' : ''|unidade|titulo|a|detalhes|COURT|lista\.findIndex\(.*\)\+1|NAV\.map\(.*|redes\(.*\)|\$\{?.*)$/;
  const bruto = [];
  for (const f of ['script.js', 'estatisticas.js']) {
    for (const m of read(f).matchAll(/\$\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}/g)) {
      const e = m[1].trim();
      if (/^(H|encodeURIComponent|numSeguro|urlSegura|imgSegura|numero|nome)\(/.test(e) || /^H\(/.test(e)) continue;
      if (/\b(p|j|n|x|e|a|nome|ano|tipo|titulo|texto|url|v|k)\.(nome|apelido|adversario|competicao|data|titulo|texto|link|foto|escudo|local|obs|desfalques|bio|id|pos|num)\b/.test(e) && !/H\(|encodeURIComponent\(|imgSegura\(|urlSegura\(/.test(e)) bruto.push(f + ': ${' + e.slice(0, 70) + '}');
    }
  }
  assert.deepEqual(bruto, []);
});

// ---------- Funções de saída segura ----------
test('H(): escapa HTML, aspas e crases; preserva texto normal', { skip: !hasSeg }, () => {
  assert.equal(seg.H('Astro E.C. – Ação & Cia'), 'Astro E.C. – Ação &amp; Cia');
  assert.equal(seg.H('<img src=x onerror=alert(1)>'), '&lt;img src=x onerror=alert(1)&gt;');
  assert.equal(seg.H('" onmouseover="x'), '&quot; onmouseover=&quot;x'); assert.equal(seg.H("'"), '&#39;'); assert.equal(seg.H(null), ''); assert.equal(seg.H(undefined), ''); assert.equal(seg.H(0), '0');
});
test('urlSegura(): só https:// e páginas internas; bloqueia esquemas perigosos', { skip: !hasSeg }, () => {
  const ruins = ['javascript:alert(1)', 'JaVaScRiPt:alert(1)', ' javascript:1', 'data:text/html,<script>1</script>', 'vbscript:1', 'http://x.com', '//evil.com', '\\\\evil.com', 'https://a.com/"onmouseover="x', 'https://a.com/<x>', 'https://a.com/\nx', 'https://a.com/\u0000', 'file:///etc/passwd', '../x.html', '/x.html', 'x.html"', 'x.js', 'jogos.html#<x>', 'https://' + 'a'.repeat(3000), '', null, undefined, 42];
  for (const u of ruins) assert.equal(seg.urlSegura(u, true), '', 'deveria bloquear: ' + String(u).slice(0, 40));
  for (const u of ['https://www.instagram.com/valhallafcbr/', 'https://www.instagram.com/felikmd/']) assert.equal(seg.urlSegura(u), u);
  for (const u of ['jogos.html#20', 'jogador.html?id=thiago', 'estatisticas.html', 'jogos.html']) assert.equal(seg.urlSegura(u, true), u);
  assert.equal(seg.urlSegura('jogos.html#20', false), '', 'link interno só quando permitido');
});
test('imgSegura(), mailtoSeguro(), numSeguro(), idSeguro()', { skip: !hasSeg }, () => {
  assert.equal(seg.imgSegura('img elenco/felipe.jpeg'), 'img elenco/felipe.jpeg'); assert.equal(seg.imgSegura('img/escudo_fluxo.png', ''), 'img/escudo_fluxo.png');
  for (const b of ['javascript:1', 'http://evil/x.png', '//evil/x.png', 'img/../../etc/passwd.png', 'img/x.png" onerror="1', 'img/x.svg', '/img/x.png', 'img/x.png?a', null]) assert.equal(seg.imgSegura(b, 'PADRAO'), 'PADRAO', b);
  assert.equal(seg.mailtoSeguro('contato@valhalla.com'), 'mailto:contato@valhalla.com');
  for (const b of ['a@b.com?cc=x@y.com', 'a@b.com,c@d.com', '"><x>@b.com', 'javascript:1@b.com', 'a b@c.com', '']) assert.equal(seg.mailtoSeguro(b), '', b);
  assert.equal(seg.numSeguro('50'), 50); assert.equal(seg.numSeguro('1%;background:url(x)', 7), 7); assert.equal(seg.numSeguro(null, 9), 9); assert.equal(seg.numSeguro(NaN, 3), 3); assert.equal(seg.numSeguro(16.5), 16.5);
  assert.equal(seg.idSeguro('felipe-santos'), 'felipe-santos'); for (const b of ['<x>', '__proto__ ', '../a', 'a'.repeat(65), '', null, 5, 'a b']) assert.equal(seg.idSeguro(b), null, String(b));
});

// ---------- Exposição de informação / arquivos ----------
test('Pasta publicada contém apenas arquivos de site (sem .env, .git, relatórios, testes, zips, mapas)', () => {
  const ext = new Set(['.html', '.js', '.css', '.json', '.txt', '.png', '.jpg', '.jpeg', '.jfif', '.otf']);
  for (const f of walk(SITE)) {
    const rel = path.relative(SITE, f);
    assert.ok(!/(^|\/)\.|\.(env|pem|key|map|zip|bak|old|log|sql|md)$/i.test(rel), 'arquivo sensível/inesperado: ' + rel);
    assert.ok(ext.has(path.extname(f).toLowerCase()), 'extensão inesperada: ' + rel);
  }
  assert.ok(!fs.existsSync(path.join(SITE, 'SECURITY_REPORT.md')) && !fs.existsSync(path.join(SITE, 'tests')), 'relatório/testes não podem ficar na pasta pública');
});
test('Sem segredos, tokens ou credenciais no código (padrões comuns)', () => {
  const pad = [/AKIA[0-9A-Z]{16}/, /-----BEGIN [A-Z ]*PRIVATE KEY-----/, /\bgh[pousr]_[A-Za-z0-9]{30,}/, /\bsk-[A-Za-z0-9]{20,}/, /xox[baprs]-[A-Za-z0-9-]{10,}/, /AIza[0-9A-Za-z_-]{35}/, /(api[_-]?key|secret|passw(or)?d|senha|token|bearer)\s*[:=]\s*['"][^'"]{6,}/i, /eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}\./];
  for (const f of [...walk(SITE), ...walk(__dirname)].filter(f => /\.(js|html|css|json|txt|md)$/.test(f))) { const s = fs.readFileSync(f, 'utf8'); for (const r of pad) assert.ok(!r.test(s), path.relative(ROOT, f) + ' casa com ' + r); }
  assert.ok(!fs.existsSync(path.join(ROOT, '.env')));
});
test('.gitignore protege .env e arquivos de credencial', () => {
  const g = fs.readFileSync(path.join(ROOT, '.gitignore'), 'utf8'); for (const p of ['.env', '*.pem', '*.key', 'node_modules/', '.vercel/']) assert.ok(g.includes(p), p);
});
test('Sem dependências de terceiros no projeto (nenhum package.json/node_modules a auditar)', () => {
  assert.ok(!fs.existsSync(path.join(SITE, 'package.json')) && !fs.existsSync(path.join(SITE, 'node_modules')));
});

// ---------- Integridade dos dados (estatísticas/jogadores) ----------
function carregarDados() {
  const ctx = vm.createContext({}); const src = ['jogadores.js', 'jogos.js'].map(f => read(f).replace(/\bconst (\w+)\s*=/g, 'var $1 =')).join('\n'); vm.runInContext(src, ctx); return ctx;
}
test('Dados: sem HTML/esquemas perigosos em nenhum texto; caminhos de imagem válidos e existentes', { skip: !hasSeg }, () => {
  const d = carregarDados(); const ruins = [];
  const visita = (v, trilha) => { if (typeof v === 'string') { if (/[<>]|javascript:|data:text|on\w+\s*=/i.test(v)) ruins.push(trilha + ' = ' + v.slice(0, 50)); } else if (v && typeof v === 'object') for (const k in v) visita(v[k], trilha + '.' + k); };
  for (const n of ['JOGADORES', 'HISTORICOS', 'JOGOS', 'PROXIMOS', 'ASSISTENCIAS_TEMPORADA']) visita(d[n], n);
  assert.deepEqual(ruins, []);
  const imgs = [...d.JOGADORES, ...d.HISTORICOS].map(p => p.foto).concat([...d.JOGOS, ...d.PROXIMOS].map(j => j.escudo).filter(Boolean));
  for (const i of imgs) { assert.equal(seg.imgSegura(i, null), i, 'caminho de imagem inválido: ' + i); assert.ok(fs.existsSync(path.join(SITE, i)), 'imagem inexistente: ' + i); }
  const sc = read('script.js'); for (const m of sc.matchAll(/'(https?:\/\/[^']*)'/g)) assert.ok(/^https:\/\//.test(m[1]) && !!seg.urlSegura(m[1]), 'URL inválida no script.js: ' + m[1]);
});
test('Dados: consistência das estatísticas (ids únicos, referências existentes, placares válidos)', { skip: !hasSeg }, () => {
  const d = carregarDados(); const ids = [...d.JOGADORES, ...d.HISTORICOS].map(p => p.id);
  assert.equal(new Set(ids).size, ids.length, 'ids de jogadores duplicados');
  const jid = d.JOGOS.map(j => j.id); assert.equal(new Set(jid).size, jid.length, 'ids de jogos duplicados');
  const exist = new Set(ids); const probs = [];
  d.JOGOS.forEach(j => {
    if (!/^\d{2}\/\d{2}\/\d{4}$/.test(j.data || '')) probs.push(`jogo ${j.id}: data inválida`);
    if (j.gv != null && !(Number.isInteger(j.gv) && j.gv >= 0 && j.gv < 100 && Number.isInteger(j.ga) && j.ga >= 0 && j.ga < 100)) probs.push(`jogo ${j.id}: placar inválido`);
    if (j.r && !['V', 'E', 'D'].includes(j.r)) probs.push(`jogo ${j.id}: r inválido`);
    (j.gols || []).forEach(g => { if (g.j && !exist.has(g.j)) probs.push(`jogo ${j.id}: gol de id inexistente ${g.j}`); });
    (j.escalacao || []).forEach(e => { if (!exist.has(e.j)) probs.push(`jogo ${j.id}: escalação id inexistente ${e.j}`); if (e.res && !exist.has(e.res)) probs.push(`jogo ${j.id}: reserva inexistente ${e.res}`); });
    (j.reservas || []).forEach(r => { if (!exist.has(r)) probs.push(`jogo ${j.id}: reserva inexistente ${r}`); });
  });
  Object.values(d.ASSISTENCIAS_TEMPORADA).forEach(t => Object.keys(t).forEach(k => { if (!exist.has(k)) probs.push('assistência de id inexistente ' + k); }));
  assert.deepEqual(probs, []);
});

// ---------- "Build" (projeto estático: não há etapa de compilação; validamos sintaxe e referências) ----------
test('Build estático: todo JS tem sintaxe válida e todas as referências locais existem', () => {
  for (const f of walk(SITE).filter(f => f.endsWith('.js'))) assert.doesNotThrow(() => new vm.Script(fs.readFileSync(f, 'utf8'), { filename: f }), f);
  const faltando = [];
  for (const f of htmls) {
    const s = read(f);
    for (const m of s.matchAll(/<(?:img|script|link|a)\b[^>]*?\b(?:src|href)="([^"#?]+)(?:[?#][^"]*)?"[^>]*>/g)) {
      const ref = m[1]; if (/^(https?:|mailto:|tel:|#|data:)/.test(ref)) continue;
      if (!fs.existsSync(path.join(SITE, decodeURI(ref)))) { if (/\bdata-rm\b/.test(m[0])) continue; faltando.push(f + ' -> ' + ref); }
    }
  }
  const css = read('styles.css'); const ff = [...css.matchAll(/@font-face\s*{[^}]*}/g)].map(m => m[0]);
  const urls = t => [...t.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)].map(m => m[1]).filter(u => !/^(data:|https?:)/.test(u));
  for (const b of ff) if (!urls(b).some(u => fs.existsSync(path.join(SITE, decodeURI(u))))) faltando.push('@font-face sem nenhuma fonte existente: ' + b.slice(0, 60));   // fontes extras de fallback podem não existir
  for (const u of urls(ff.reduce((t, b) => t.replace(b, ''), css))) if (!fs.existsSync(path.join(SITE, decodeURI(u)))) faltando.push('styles.css -> ' + u);
  assert.deepEqual(faltando, []);
});
