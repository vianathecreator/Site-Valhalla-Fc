// ===== CONTEÚDO DO SITE (edite aqui) =====
const CLUBE = {
  local: 'Recanto Verde do Sol, São Mateus – São Paulo/SP',
  // Preencha o link ou e-mail para a rede aparecer no site (rodapé e Sobre nós).
  redes: { Instagram: 'https://www.instagram.com/valhallafcbr/', TikTok: '', YouTube: '', WhatsApp: '', Email: '' }
};
const NOTICIAS = [
  { data: '04/12/2026', titulo: 'Thiago faz 5 gols na goleada do Valhalla', texto: 'O atacante Thiago Roberto marcou 5 gols na goleada de 7 a 2 do Valhalla contra o Teimosos na última rodada da Copa FJU. Eduardo fez os outros dois gols.', link: 'jogos.html#20', botao: 'Ver a partida' },
  { data: '02/12/2026', titulo: 'Valhalla lança página oficial de estatísticas', texto: 'Confira os rankings de artilheiros e jogadores com mais partidas registradas, com filtros por temporada. Confira também os totais de assistências registrados por temporada.', link: 'estatisticas.html' },
  { data: '02/12/2026', titulo: 'A história do Valhalla agora está no site', texto: 'Consulte os resultados, autores dos gols e escalações disponíveis das temporadas de 2025 e 2026, incluindo partidas de campo e futsal.', link: 'jogos.html' },
  { data: '29/11/2026', titulo: 'Valhalla goleia o Teimosos por 7 a 2', texto: 'Os Guerreiros da Quebrada conquistaram uma vitória na quarta rodada da Copa FJU, no CEU Alto Alegre, com cinco gols de Thiago e dois de Edu.', link: 'jogos.html#20' },
  { data: '29/11/2026', titulo: 'Thiago marca cinco gols na Copa FJU', texto: 'O camisa 9 foi o destaque ofensivo na vitória sobre o Teimosos, balançando as redes cinco vezes. Confira seus números pelo clube.', link: 'jogador.html?id=thiago' }
];
// ===== FIM DO CONTEÚDO =====

const $ = s => document.querySelector(s), pg = document.body.dataset.p;
const J = id => [...JOGADORES, ...HISTORICOS].find(p => p.id === id);
const curto = p => p.apelido || p.nome.split(' ')[0];
const NR = { V: 'Vitória', E: 'Empate', D: 'Derrota' };
const res = j => j.r || (j.gv > j.ga ? 'V' : j.gv < j.ga ? 'D' : 'E');
const placar = j => j.gv == null ? '– x –' : `${j.gv} x ${j.ga}`;
const vesc = '<img class="esc" src="img/escudo_valhalla.png" alt="Valhalla">';
const esc = j => j.escudo ? `<img class="esc adv" src="${j.escudo}" alt="${j.adversario}">` : `<span class="inic">${j.adversario[0]}</span>`;
const cardJogo = j => `<a class="card jogo" href="jogos.html#${j.id}"><div class="l">${j.data ? j.data + '<br>' : ''}${j.competicao}</div><div class="p">${vesc}<span>${placar(j)}</span>${esc(j)}</div><div class="l"><b>Valhalla x ${j.adversario}</b> <span class="tag ${res(j)}">${NR[res(j)]}</span></div></a>`;
const redes = (c = 'btn o') => Object.entries(CLUBE.redes).filter(([, v]) => v).map(([k, v]) => `<a class="${c}" href="${v.includes('@') && !v.startsWith('http') ? 'mailto:' + v : v}" target="_blank" rel="noopener">${k}</a>`).join('');

// Cabeçalho e rodapé (iguais em todas as páginas)
const NAV = [['index', 'Início'], ['jogos', 'Jogos'], ['elenco', 'Elenco'], ['estatisticas', 'Estatísticas'], ['titulos', 'Títulos'], ['torcedor', 'Área do torcedor'], ['sobre', 'Sobre nós']];
let at = location.pathname.split('/').pop().replace('.html', '') || 'index';
if (at === 'jogador') at = 'elenco';
$('#topo').innerHTML = `<div class="hd"><a class="marca" href="index.html"><img src="img/escudo_valhalla.png" alt="Escudo do Valhalla">VALHALLA FC</a><button class="menu" aria-label="Abrir menu">☰</button><nav>${NAV.map(([a, t]) => `<a href="${a}.html"${a === at ? ' class="ativo"' : ''}>${t}</a>`).join('')}</nav></div>`;
$('.menu').onclick = () => $('nav').classList.toggle('aberto');
$('#rodape').innerHTML = `<div class="ft"><div><h3>Valhalla FC</h3><p>Guerreiros da Quebrada.<br>Clube amador de futebol e futsal, desde 2025.</p></div><div><h3>Contato</h3><p>${CLUBE.local}</p>${redes('')}</div><div><h3>Navegue</h3>${NAV.map(([a, t]) => `<a href="${a}.html">${t}</a>`).join('')}</div></div><div class="copy">© 2025–2026 Valhalla FC. Todos os direitos reservados.</div>`;

// Início
if (pg === 'inicio') {
  // Destaque do topo: sempre a notícia mais recente (primeira de NOTICIAS)
  const ult = NOTICIAS[0];
  $('#hero-data').textContent = 'Última notícia · ' + ult.data;
  $('#hero-titulo').textContent = ult.titulo;
  $('#hero-texto').textContent = ult.texto;
  $('#hero-link').href = ult.link;
  $('#hero-link').textContent = ult.botao || 'Ler notícia';

  // Próximos jogos: só os que ainda não aconteceram
  const hoje = new Date(); hoje.setHours(0, 0, 0, 0);
  const dia = d => { const [dd, mm, aa] = d.split('/'); return new Date(+aa, mm - 1, +dd); };
  const prox = PROXIMOS.filter(p => dia(p.data) >= hoje).sort((a, b) => dia(a.data) - dia(b.data));
  if (prox.length) {
    $('#prox-sec').hidden = false;
    $('#prox').innerHTML = prox.map(p => `<div class="card jogo"><div class="l">${p.data}${p.competicao ? '<br>' + p.competicao : ''}</div><div class="p">${vesc}<span>x</span>${esc(p)}</div><div class="l"><b>Valhalla x ${p.adversario}</b> <span class="tag A">Agendado</span></div></div>`).join('');
  }
  $('#res').innerHTML = JOGOS.slice(0, 3).map(cardJogo).join('');
  $('#nots').innerHTML = NOTICIAS.slice(1).map(n => `<a class="card" href="${n.link}"><div class="l">${n.data}</div><h3>${n.titulo}</h3><p>${n.texto}</p></a>`).join('');
}

// Elenco
if (pg === 'elenco') $('#grade').innerHTML = JOGADORES.map(p => `<a class="card atleta" href="jogador.html?id=${p.id}"><img src="${p.foto}" alt="${p.nome}" loading="lazy"><span class="n">${p.num ?? ''}</span><div class="i"><h3>${p.nome}</h3><p>${p.pos.join(', ')}</p></div></a>`).join('');

// Jogador individual: uma única página (jogador.html?id=...) serve para todos
if (pg === 'jogador') {
  const p = J(new URLSearchParams(location.search).get('id'));
  if (!p) $('#app').innerHTML = '<div class="wrap"><h1>Jogador não encontrado</h1><p><a href="elenco.html">Voltar ao elenco</a></p></div>';
  else {
    document.title = p.nome + ' – Valhalla FC';
    const ps = JOGOS.filter(j => (j.escalacao || []).some(e => e.j === p.id || e.res === p.id) || (j.reservas || []).includes(p.id) || (j.gols || []).some(g => g.j === p.id));
    let g = 0, mais = false;
    ps.forEach(j => (j.gols || []).forEach(x => { if (x.j === p.id) { if (x.qtd) g += x.qtd; else { g++; mais = true; } } }));
    const vazio = '<p class="perfil-vazio">Informações ainda não cadastradas.</p>';
    const listaPerfil = itens => itens?.length ? `<ul class="perfil-lista">${itens.map(([ano, nome]) => `<li><span>${ano}</span><strong>${nome}</strong></li>`).join('')}</ul>` : vazio;
    const detalhes = `<section class="perfil-detalhes"><h2 class="t">Biografia</h2><div class="card perfil-bio">${p.bio ? p.bio.split('\n\n').map(t => `<p>${t}</p>`).join('') : vazio}</div><div class="perfil-colunas"><section><h2 class="t">Carreira</h2><div class="card">${listaPerfil(p.carreira)}</div></section><section><h2 class="t">Títulos</h2><div class="card">${listaPerfil(p.titulos)}</div></section></div><h2 class="t">Redes sociais</h2><div class="card perfil-redes">${p.redes?.length ? p.redes.map(([tipo, nome, url]) => `<a href="${url}" target="_blank" rel="noopener noreferrer"><span>${tipo}</span><strong>${nome}</strong></a>`).join('') : vazio}</div></section>`;
    $('#app').innerHTML = `<div class="wrap"><a class="voltar" href="elenco.html">‹ Elenco</a><div class="perfil"><img src="${p.foto}" alt="${p.nome}"><div><div class="big">${p.num ?? '–'}</div><h1>${p.nome}</h1><p class="sub">${p.pos.join(' / ')}</p><div class="stats"><div class="card"><b>${ps.length}</b>Partidas registradas</div><div class="card"><b>${g}${mais ? '+' : ''}</b>Gols registrados</div><div class="card"><b>${Object.values(ASSISTENCIAS_TEMPORADA).reduce((n, a) => n + (a[p.id] || 0), 0)}</b>Assistências registradas</div></div></div></div>${detalhes}</div>`;
  }
}

// Jogos: lista e detalhe da partida (jogos.html#8)
const COURT = '<svg viewBox="0 0 300 400" fill="none" stroke="#f2eee855" stroke-width="2"><path d="M0 200h300"/><circle cx="150" cy="200" r="38"/><path d="M75 0a75 75 0 0 0 150 0M75 400a75 75 0 0 1 150 0"/></svg>';
const BASE = { GOL: [50, 86], FIX: [50, 64], ALE: [16, 44], ALD: [84, 44], PIV: [50, 18] };
function quadra(e, jogo) {
  const campo = jogo.modalidade === 'campo';
  const linhas = campo ? `<svg viewBox="0 0 300 400" fill="none" stroke="#f2eee855" stroke-width="2"><path d="M0 200H300"/><circle cx="150" cy="200" r="38"/><path d="M65 0V65H235V0M105 0V25H195V0M65 400V335H235V400M105 400V375H195V400"/></svg>` : COURT;
  const n = {}, k = {};
  e.forEach(p => n[p.pos] = (n[p.pos] || 0) + 1);
  const nome = id => { const a = J(id); return a ? curto(a) : id; };
  const numero = id => J(id)?.num ?? '–';
  const reservas = (jogo.reservas || []).filter(id => !e.some(p => p.res === id));
  return `<div class="quadra${campo ? ' campo' : ''}">${linhas}${e.map(p => {
    let x = p.x, y = p.y;
    if (x == null || y == null) {
      [x,y] = BASE[p.pos] || [50,50];
      const i = k[p.pos] || 0; k[p.pos] = i + 1;
      if (n[p.pos] > 1) x += (i - (n[p.pos] - 1)/2)*32;
    } else if (!campo) {
      x = Math.abs(x-50)<2 ? 50 : x<50 ? 16 : 84;
      y = 18 + (y-12)*68/76;
    }
    return `<div class="atl" style="left:${x}%;top:${y}%"><b>${p.num ?? numero(p.j)}</b><span>${nome(p.j)}</span>${p.res ? `<i>↻ ${numero(p.res)} ${nome(p.res)}</i>` : ''}</div>`;
  }).join('')}</div>${reservas.length ? `<div class="reservas-quadra"><span>Reservas:</span> ${reservas.map(id => `<i>↻ ${numero(id)} ${nome(id)}</i>`).join(' ')}</div>` : ''}<p class="l" style="text-align:center">↻ indica o reserva que ocupou a posição.${reservas.length ? " Reservas listados separadamente não têm posição registrada." : ""}</p>`;
}
const detalhe = j => `<a class="voltar" href="jogos.html">‹ Todos os jogos</a><div class="pl">${vesc}<span>${placar(j)}</span>${esc(j)}</div><p class="sub" style="text-align:center">Valhalla x ${j.adversario} – <span class="${res(j)}">${NR[res(j)]}</span></p><div class="meta">${[['Competição', j.competicao + (j.fase ? ' – ' + j.fase : '')], ['Data', [j.data, j.horario].filter(Boolean).join(' às ')], ['Local', j.local], ['Gols do Valhalla', (j.gols || []).map(x => x.nome + (x.qtd > 1 ? ` (${x.qtd}x)` : '')).join(', ')], ['Desfalques', j.desfalques], ['Observação', j.obs]].filter(m => m[1]).map(([a, b]) => `<div><small>${a}</small>${b}</div>`).join('')}</div><h2 class="t">Escalação</h2>${j.escalacao ? quadra(j.escalacao, j) : '<p class="l">A escalação desta partida ainda não foi registrada.</p>'}`;
if (pg === 'jogos') {
  const ver = () => {
    const j = JOGOS.find(x => x.id == location.hash.slice(1));
    $('#app').innerHTML = j ? detalhe(j) : `<h2 class="t">Todos os jogos</h2><div class="grade">${JOGOS.map(cardJogo).join('')}</div>`;
    scrollTo(0, 0);
  };
  addEventListener('hashchange', ver); ver();
}

// Sobre nós
if (pg === 'sobre') $('#redes').innerHTML = redes();
