// ==========================================
// SEGURANÇA — funções compartilhadas por todas as páginas.
// Todo dado (jogadores, jogos, notícias, redes) que entra em innerHTML DEVE passar por
// H() (texto), urlSegura()/mailtoSeguro() (links) ou imgSegura() (imagens).
// Assim, mesmo que um dado seja adulterado ou digitado errado, ele nunca vira código.
// Não altera a aparência: textos normais são exibidos exatamente como antes.
// ==========================================

// Escapa texto para uso em HTML (conteúdo e atributos entre aspas).
const H = v => (v == null ? '' : String(v)).replace(/[&<>"'`]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;', '`': '&#96;' }[c]));

// Links externos: somente https://. Links internos: somente "pagina.html", "pagina.html?x=y" ou "pagina.html#id".
// Qualquer outra coisa (javascript:, data:, //host, http:, caracteres de controle) retorna '' (inválido).
const urlSegura = (u, permitirInterna = false) => {
  const s = (u == null ? '' : String(u)).trim();
  if (!s || s.length > 2048) return '';
  if (/^https:\/\/[^\s<>"'`\\\u0000-\u001f]+$/i.test(s)) { try { return new URL(s).protocol === 'https:' ? s : ''; } catch { return ''; } }
  if (permitirInterna && /^[a-z0-9_-]+\.html(\?[\w\-=&.%]*)?(#[\w-]*)?$/i.test(s)) return s;
  return '';
};

// E-mail para link mailto: (formato estrito, sem parâmetros nem caracteres especiais).
const mailtoSeguro = v => { const s = (v == null ? '' : String(v)).trim(); return /^[^\s@<>"'`,;?&:/\\]{1,64}@[a-z0-9.-]{1,255}\.[a-z]{2,24}$/i.test(s) ? 'mailto:' + s : ''; };

// Imagens: somente arquivos locais em img/ ou img elenco/ (sem "..", sem esquema, sem aspas).
// Se inválido, devolve `padrao` (por padrão, a foto genérica do elenco).
const imgSegura = (p, padrao = 'img elenco/default.jfif') => {
  const s = p == null ? '' : String(p);
  return /^img( elenco)?\/[\w][\w .-]{0,100}\.(png|jpe?g|jfif|webp|gif)$/i.test(s) && !s.includes('..') ? s : padrao;
};

// Número finito (para estilos inline calculados); caso contrário usa o valor padrão.
const numSeguro = (v, padrao = 50) => (Number.isFinite(+v) && v !== null && v !== '' ? +v : padrao);

// Identificador vindo da URL (?id=): apenas letras, números, "_" e "-", até 64 caracteres.
const idSeguro = v => (typeof v === 'string' && /^[\w-]{1,64}$/.test(v) ? v : null);

if (typeof module !== 'undefined') module.exports = { H, urlSegura, mailtoSeguro, imgSegura, numSeguro, idSeguro };
