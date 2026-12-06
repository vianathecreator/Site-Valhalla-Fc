// Rankings calculados a partir do histórico de partidas.
const temporada = document.querySelector('#temporada');
const ano = j => (j.data || '').match(/\d{4}$/)?.[0];
const anos = [...new Set(JOGOS.map(ano).filter(Boolean))].sort().reverse();
anos.forEach(a => temporada.add(new Option(a, a)));
function renderRankings() {
  const jogos = JOGOS.filter(j => (j.r || (j.gv != null && j.ga != null)) && (!temporada.value || ano(j) === temporada.value));
  const dados = new Map([...JOGADORES, ...HISTORICOS].map(p => [p.id, {...p, gols: 0, assistencias: 0, jogos: 0, minimo: false}]));
  jogos.forEach(j => {
    const presentes = new Set();
    (j.escalacao || []).forEach(e => { presentes.add(e.j); if (e.res) presentes.add(e.res); });
    (j.reservas || []).forEach(id => presentes.add(id));
    ['gols'].forEach(tipo => (j[tipo] || []).forEach(e => {
      if (e.contra) return;
      const id = e.j || (e.nome ? 'historico:' + e.nome : null);
      if (!id) return;
      if (!dados.has(id) && e.nome) dados.set(id, {id, nome: e.nome, foto: 'img elenco/default.jfif', pos: ['Histórico'], gols: 0, assistencias: 0, jogos: 0, minimo: false, historico: true});
      const p = dados.get(id);
      if (!p) return;
      const qtd = e.qtd ?? 1;
      p[tipo] += qtd;
      if (tipo === 'gols' && e.qtd == null) p.minimo = true;
      if (qtd > 0) presentes.add(id);
    }));
    presentes.forEach(id => { if (dados.has(id)) dados.get(id).jogos++; });
  });
  Object.entries(ASSISTENCIAS_TEMPORADA).forEach(([a, totais]) => {
    if (temporada.value && temporada.value !== a) return;
    Object.entries(totais).forEach(([id, qtd]) => { if (dados.has(id)) dados.get(id).assistencias += qtd; });
  });
  const ranking = (tipo, titulo, unidade) => {
    const lista = [...dados.values()].filter(p => p[tipo] > 0).sort((a,b) => b[tipo]-a[tipo] || a.nome.localeCompare(b.nome, 'pt-BR'));
    return `<section class="ranking card"><h2>${titulo}</h2>${lista.length ? lista.map((p,i) => `<${p.historico ? 'div' : 'a'} class="ranking-linha" ${p.historico ? '' : `href="jogador.html?id=${encodeURIComponent(p.id)}"`}><span class="ranking-pos">${lista.findIndex(x => x[tipo] === p[tipo])+1}º</span><img src="${H(imgSegura(p.foto))}" alt="" loading="lazy"><span class="ranking-nome">${H(p.apelido || p.nome)}<small>${H(p.pos[0])}</small></span><strong>${H(p[tipo])}${tipo === 'gols' && p.minimo ? '+' : ''}<small>${unidade}</small></strong></${p.historico ? 'div' : 'a'}>`).join('') : `<p class="ranking-vazio">${tipo === 'assistencias' && !jogos.some(j => Array.isArray(j.assistencias)) ? 'Nenhuma assistência registrada neste período.' : 'Nenhum registro disponível neste período.'}</p>`}</section>`;
  };
  document.querySelector('#cobertura').textContent = `${jogos.length} partidas no histórico • ${jogos.filter(j => Array.isArray(j.gols)).length} com autores de gols • assistências por temporada (sem vínculo a partidas) • ${jogos.filter(j => Array.isArray(j.escalacao)).length} com escalação`;
  document.querySelector('#rankings').innerHTML = ranking('gols','Artilheiros','gols') + ranking('assistencias','Maiores assistentes','assist.') + ranking('jogos','Mais jogos','jogos');
}
temporada.addEventListener('change', renderRankings);
renderRankings();
