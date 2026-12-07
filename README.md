# Valhalla FC ⚔️ — Site Oficial

Site oficial do **Valhalla Futebol Clube Brasil**, clube amador de futebol e futsal do Recanto Verde do Sol, São Mateus – São Paulo/SP.

🔗 **https://valhallafc.com.br**

## O que tem no site

- **Início:** última notícia em destaque, próximos jogos, últimos resultados e notícias.
- **Jogos:** histórico de partidas com placar, local, gols e escalação em quadra/campo.
- **Elenco:** todos os jogadores, com página individual (`jogador.html?id=...`).
- **Estatísticas:** rankings de artilheiros, assistências e jogos, com filtro por temporada.
- **Títulos, Apoie (Pix e patrocínio) e Sobre nós.**

Site estático (HTML, CSS e JavaScript puro). Não tem servidor, banco de dados nem dependências. Hospedado na Vercel, com Google AdSense.

## Estrutura

```
Valhalla-site/        ← pasta publicada na Vercel (Root Directory)
├── *.html            páginas
├── script.js         notícias, dados do clube e montagem das páginas
├── jogos.js          jogos, escalações, assistências e próximos jogos
├── jogadores.js      elenco e jogadores históricos
├── estatisticas.js   rankings
├── seguranca.js      funções de segurança (escape de HTML, validação de links e imagens)
├── styles.css        visual
├── vercel.json       cabeçalhos de segurança (CSP, HSTS etc.)
├── ads.txt           autorização de anúncios (AdSense)
├── img/ e img elenco/
└── fonts/
tests/                ← testes de segurança (fora da pasta publicada)
SECURITY_REPORT.md    ← relatório da auditoria (fora da pasta publicada)
```

> ⚠️ Na Vercel, o **Root Directory** deve ser `Valhalla-site`. Não coloque relatórios, testes ou arquivos internos dentro dessa pasta, porque ela é pública.

## Como atualizar o site

### Cadastrar um jogo novo (`jogos.js`)
Copie um jogo existente no topo da lista `JOGOS` (do mais novo para o mais antigo):

```js
{
  id: 25,                       // use um número que ainda não existe (os ids NÃO são em ordem de data)
  adversario: 'Nome do time',
  escudo: 'img/escudo_time.jpeg',
  gv: 3, ga: 1,                 // gols do Valhalla / do adversário
  competicao: 'Copa FJU – 3ª edição',
  fase: '6ª rodada – Fase de Grupos',
  data: '20/12/2026',           // dd/mm/aaaa
  horario: '17:00',
  local: 'CEU Alto Alegre',
  gols: [ { j: 'thiago', nome: 'Thiago Roberto', qtd: 2 } ],
  assistencias: [ { j: 'edu', qtd: 1 } ],
  escalacao: [
    { pos: 'GOL', j: 'jonas' },
    { pos: 'FIX', j: 'edu' },
    { pos: 'ALE', j: 'mateus' },
    { pos: 'ALD', j: 'felipe', res: 'guilherme-69' },   // res = reserva que entrou no lugar
    { pos: 'PIV', j: 'thiago' }
  ]
}
```

- Posições: `GOL`, `FIX`, `ALE`, `ALD`, `PIV`.
- Vitória por W.O.: coloque só o placar e `obs: 'Vitória por W.O.'` (sem gols nem escalação).
- **Assistências nos rankings** vêm de `ASSISTENCIAS_TEMPORADA` (no fim do `jogos.js`). Some lá o total do jogador na temporada.
- Depois que o jogo acontecer, **apague-o de `PROXIMOS`**.

### Próximos jogos (`jogos.js`, lista `PROXIMOS`)
```js
{ adversario: 'Manicos', escudo: 'img/escudo_manicos.jpeg', data: '20/12/2026' }
```
Jogos com data passada somem sozinhos da página inicial.

### Jogador novo (`jogadores.js`)
Copie um item de `JOGADORES` e mude os dados. A página dele (`jogador.html?id=...`) é criada automaticamente. Quem não é do elenco atual vai em `HISTORICOS`.

### Notícia nova (`script.js`, lista `NOTICIAS`)
A **primeira** da lista vira o destaque da página inicial.

```js
{ data: '06/12/2026', titulo: '...', texto: '...', link: 'jogos.html#23', botao: 'Ver a partida',
  imagem: 'img/foto.jpg', imagemAlt: 'Descrição da foto' }   // imagem e botao são opcionais
```

### Regras para os dados (por segurança)
O site bloqueia valores fora destes padrões:
- **Imagens:** só arquivos dentro de `img/` ou `img elenco/` (png, jpg, jpeg, jfif, webp, gif).
- **Links:** só `https://...` ou páginas do próprio site (`jogos.html#20`, `jogador.html?id=thiago`).
- **Textos:** são sempre exibidos como texto puro (HTML digitado nos dados aparece escrito, não é executado).

## Testes

Precisa do Node.js 20 ou superior. Na raiz do repositório:

```bash
node --test tests/*.test.js
```

Os testes conferem cabeçalhos de segurança, proteção contra XSS, links e imagens, ausência de segredos e a consistência dos dados (ids únicos, jogadores existentes, placares e datas válidos). Os testes de navegador usam Playwright e são ignorados se ele não estiver instalado.

**Rode antes de cada deploy.** Eles pegam erros de digitação nos dados, como um id de jogador inexistente.

## Segurança

- Os cabeçalhos (CSP, HSTS, nosniff etc.) ficam em `Valhalla-site/vercel.json`.
- A CSP é compatível com o AdSense. O Google não recomenda restringir os domínios dos anúncios.
- Domínio próprio: `valhallafc.com.br` (registrado no Registro.br, hospedado na Vercel com HTTPS automático).
- O `ads.txt` fica na raiz do domínio: `https://valhallafc.com.br/ads.txt`.
- Nunca suba senhas, tokens ou arquivos `.env` (o `.gitignore` já bloqueia). O site não precisa de nenhum segredo.
- Detalhes da auditoria, riscos residuais e itens para conferir manualmente: `SECURITY_REPORT.md`.

## Contato e apoio

- Site: [valhallafc.com.br](https://valhallafc.com.br)
- Instagram: [@valhallafcbr](https://www.instagram.com/valhallafcbr/)
- Apoie o clube pelo QR Code Pix na página **Apoie**.

## Créditos

- **Felipe Viana:** fundador, presidente, design gráfico e identidade visual
- **Kelven:** fotografia esportiva

## Licença

MIT. Veja o arquivo [LICENSE](LICENSE).