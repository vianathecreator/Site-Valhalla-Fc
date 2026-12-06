# Relatório de Segurança — Site oficial do Valhalla FC

**Data da auditoria:** 05/12/2026
**Escopo:** código do repositório enviado (`Site-Valhalla-Fc-main`). Nada foi testado no site publicado, nenhum deploy/commit/push foi feito e nenhuma configuração externa (DNS, contas, Vercel, GitHub, AdSense) foi alterada.
**Tecnologia identificada:** site 100% estático (HTML + CSS + JavaScript puro), hospedado na Vercel, com Google AdSense. **Não há** servidor, banco de dados, API própria, formulários, login, cookies, `localStorage`, `fetch`/`XMLHttpRequest`, `eval` ou dependências npm (verificado por busca no código original).

> ⚠️ Este arquivo está na **raiz do repositório, fora de `Valhalla-site/`**, de propósito: se a pasta publicada na Vercel for `Valhalla-site/`, o relatório não fica acessível ao público. Não o mova para dentro dela.

---

## 1. Resumo executivo

O site tem uma superfície de ataque pequena e **nenhuma vulnerabilidade crítica ou alta** foi encontrada. Não há segredos expostos, nenhum parâmetro de URL era explorável e as imagens não têm metadados de localização.

Os problemas reais eram de **endurecimento**: (a) nenhum cabeçalho de segurança/CSP configurado; (b) todo dado era inserido em `innerHTML` sem codificação, uma falha latente de XSS que só seria explorável por alguém que conseguisse alterar os arquivos de dados do repositório, mas que bastava um erro de revisão numa alteração aparentemente "só de dados" para virar problema; (c) pequenos defeitos de validação (`#0x14` abria a partida 20).

Todos foram corrigidos e validados. **Comparado ao original, 65 páginas/estados renderizam com DOM idêntico e 22 screenshots (desktop e mobile) são idênticos pixel a pixel**, com e sem os novos cabeçalhos.

**Não declaro o site "completamente seguro".** Há riscos residuais (seção 8) e itens que só podem ser verificados fora do código (seção 10).

---

## 2. Vulnerabilidades e achados

Gravidade: **Crítica / Alta / Média / Baixa / Info**. As linhas referem-se aos arquivos **originais**.

| # | Achado | Gravidade | Onde (original) | Estado |
|---|--------|-----------|-----------------|--------|
| F1 | Nenhum cabeçalho de segurança nem CSP configurado (sem `vercel.json`): sem proteção contra clickjacking, MIME sniffing, plugins/`<object>`, injeção de `<base>`, formulário para terceiros, vazamento de referrer | **Média** | projeto inteiro | ✅ Corrigido |
| F2 | Dados inseridos em `innerHTML` **sem codificação** (nomes, textos, adversário, competição, notícias, bio, local, observações, caminhos de imagem) | **Baixa** (latente)¹ | `script.js` 23, 24, 33, 51, 54, 58, 70–72, 97, 100; `estatisticas.js` 33 | ✅ Corrigido |
| F3 | URLs vindas dos dados sem validação de esquema: `href` de notícias, redes sociais do clube e do jogador aceitariam `javascript:`; `src` de imagem aceitaria qualquer valor | **Baixa** (latente)¹ | `script.js` 25, 42, 54, 71 | ✅ Corrigido |
| F4 | Comparação frouxa no roteamento por hash: `jogos.html#0x14`, `#2e1` ou `# 20 ` abriam a partida 20 | **Baixa/Info** | `script.js` 103 | ✅ Corrigido |
| F5 | `onerror="this.remove()"` inline em `titulos.html` — incompatível com uma CSP que bloqueie scripts inline (pré-requisito técnico para F1) | **Info** | `titulos.html` 10–12 | ✅ Corrigido |
| F6 | Objetos usados como mapa com chaves vindas dos dados (`n[p.pos]`, `BASE[p.pos]`) e valores de dados em `style="left:..%"` sem coerção numérica | **Info** | `script.js` 82–98 | ✅ Corrigido |
| F7 | Sem `ads.txt` (recomendado pelo Google/IAB para impedir vendedores não autorizados de anúncios com o seu ID de editor) | **Baixa** | ausente | ✅ Criado |
| F8 | Sem `.gitignore`: risco futuro de versionar `.env`, chaves, `.vercel/` | **Baixa** | ausente | ✅ Criado |
| F9 | Sem página de política de privacidade/cookies, apesar de usar AdSense (anúncios usam cookies) e exibir dados de pessoas (alguns jogadores são menores: o texto de "Sobre" fala em 15 a 19 anos) | **Info / conformidade** | — | ⚠️ **Não alterado** (ver seção 10) |
| F10 | Texto visível ao público em `titulos.html`: "Coloque as fotos dos troféus em `img/titulos/`" (nota interna de desenvolvimento) | **Info** | `titulos.html` | ⚠️ **Não alterado** (restrição: não alterar textos) |
| F11 | QR Code Pix estático em `img/qrcode-pix.png`; o conteúdo usa **chave aleatória (UUID)**, não CPF/telefone/e-mail — boa prática; exibe o nome parcial do recebedor, algo inerente ao Pix | **Info** | `apoie.html` | ✔ Sem ação (ver risco R5) |

¹ *Sem entrada de usuário no site, F2 e F3 não são explorados por visitantes. Só viram problema se alguém alterar os dados (um PR descuidado, uma conta comprometida, ou no dia em que os dados passarem a vir de API/formulário). Por isso a gravidade é Baixa, mas é a falha de código mais relevante.*

### Verificado e **sem problema**
- **Segredos/credenciais/tokens/chaves:** nenhum no código (busca por padrões AWS, GitHub, Google, Slack, JWT, chave privada, `password=`, etc.). Nenhum `.env` no pacote. O ID do AdSense (`ca-pub-…`) é público por natureza.
- **Metadados das imagens (EXIF/GPS):** nenhuma das 27 imagens tem EXIF, GPS ou XMP.
- **Dependências:** não há `package.json`/`node_modules`; portanto não há pacotes a auditar nem `npm audit` aplicável. A única dependência externa é o script do AdSense (não pode receber SRI).
- **Parâmetros de URL (`?id=`) e `#hash`:** não eram refletidos no DOM; `?id=` só é usado como chave de busca exata. Mesmo assim foi adicionada validação.
- **`target="_blank"`:** todos já tinham `rel="noopener"`.
- **Arquivos confidenciais expostos:** nada além de arquivos do site na pasta pública (teste automatizado).
- **Integridade dos dados/estatísticas:** ids únicos, todas as referências de jogador existem, placares/datas válidos, nenhuma imagem faltando (teste automatizado). Nenhuma inconsistência encontrada.

### Não aplicável (não existe no projeto)
SQL Injection, autenticação e controle de acesso, segurança de formulários, APIs e CORS de API, variáveis de ambiente, upload de arquivos. Não existe código para isso; **não inventei achados** nessas categorias.

---

## 3. Correções implementadas

| Arquivo | Mudança | Justificativa |
|---------|---------|---------------|
| `Valhalla-site/vercel.json` *(novo)* | CSP, HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy` | F1 |
| `Valhalla-site/seguranca.js` *(novo, 38 linhas)* | Funções `H()` (escape HTML), `urlSegura()`, `mailtoSeguro()`, `imgSegura()`, `numSeguro()`, `idSeguro()` | F2, F3, F6 |
| `Valhalla-site/script.js` | cerca de 30 pontos ajustados: todo dado passa por `H()`/validadores; `res()` só aceita V/E/D; ids em links com `encodeURIComponent`; mapas sem protótipo (`Object.create(null)`, `Object.hasOwn`); `BASE` congelado; hash comparado como texto estrito com `decodeURIComponent` protegido por `try/catch`; remoção das imagens opcionais ausentes via JS | F2, F3, F4, F5, F6 |
| `Valhalla-site/estatisticas.js` | Mesma codificação nos rankings | F2 |
| 8 arquivos `.html` | `<script src="seguranca.js">` carregado antes dos demais; em `titulos.html`, `onerror="this.remove()"` → `data-rm` | F2, F5 |
| `Valhalla-site/ads.txt` *(novo)* | `google.com, pub-2232771585344072, DIRECT, f08c47fec0942fa0` (ID já presente nas páginas; linha padrão do Google) | F7 |
| `.gitignore` *(novo)* | Ignora `.env*`, chaves, `.vercel/`, `node_modules/`, logs | F8 |
| `tests/` *(novo)* | 25 testes automatizados (sem dependências instaláveis) | Seção 4 |

**Não foram tocados:** `styles.css`, `jogos.js`, `jogadores.js`, imagens, fontes, textos, notícias, informações de jogadores. Nenhuma funcionalidade foi removida.

### Decisão importante sobre a CSP e o AdSense
O Google **não publica lista de domínios** do AdSense e desaconselha criar uma (a lista fica desatualizada e passa a bloquear anúncios silenciosamente). A política oficial suportada usa *nonces* com `'strict-dynamic'` (exigindo `'unsafe-inline'`/`'unsafe-eval'` como fallback). Num site estático da Vercel não há como gerar *nonce* por requisição sem adicionar um *middleware*, o que fugiria do escopo ("não introduzir dependências desnecessárias") e arriscaria os anúncios.

Por isso a CSP aplicada **não restringe a origem dos scripts a uma lista própria** (`script-src 'self' 'unsafe-inline' 'unsafe-eval' https:`). O que ela **efetivamente bloqueia**: `<object>`/plugins, injeção de `<base>`, envio de formulário a terceiros, incorporação do site em outros sites (clickjacking), scripts/recursos via `http:` (que são reescritos para https por `upgrade-insecure-requests`). **A proteção contra XSS vem da codificação de saída (F2/F3), não da CSP.** Isto está descrito como risco residual R1.

---

## 4. Testes executados

Todos locais, controlados, com dados fictícios e sem acessar o site publicado nem a internet (requisições externas bloqueadas). Comando: `node --test tests/*.test.js` (Node ≥ 20; os 9 testes de navegador usam Chromium via Playwright e são ignorados automaticamente se o Playwright não estiver instalado).

**Testes de navegador (`tests/browser.test.js`)**
1. `?id=` com 10 payloads (XSS, `javascript:`, `__proto__`, `constructor`, `../`, 5000 caracteres, `%00`) e *parameter pollution* → nada refletido, nada executado.
2. `#hash` com payloads XSS e formas não canônicas (`0x14`, `2e1`, ` 20 `, `__proto__`) → só `#20` abre a partida 20.
3. **XSS armazenado simulado:** os dados (jogadores, jogos, próximos jogos, notícias, redes, bio, carreira, escalação com `x` malicioso) são adulterados em memória com 4 payloads + `javascript:` e 9 páginas são renderizadas → 0 execuções, 0 elementos perigosos no DOM.
4. Cabeçalhos de segurança presentes em todas as páginas e em `ads.txt`.
5. A CSP não bloqueia nenhum recurso próprio; 0 erros de JavaScript em 9 páginas.
6. Funcionalidades: menu mobile, filtro de temporada das estatísticas, página de jogador, remoção de imagem opcional ausente.
7. **Simulação do AdSense** (script https externo, script inline injetado, `eval`, iframe https, imagem e `fetch` https) → permitido pela CSP, 0 violações.
8. CSP bloqueia `<object>`, `<base>` e `form` para outro site; nenhuma requisição `http:` em texto puro.
9. Clickjacking: página não renderiza em iframe de outra origem.

**Testes estáticos/unitários (`tests/static.test.js`, Node puro)**
`vercel.json` e CSP (sem `*`, sem `http:`, `object-src 'none'`…); `ads.txt` coerente com o ID das páginas; nenhum `on*=`/`javascript:`/script inline no HTML; só scripts externos do AdSense; sem `http://`; `rel="noopener"` em todo `target="_blank"`; nenhuma interpolação de dado sem escape em `script.js`/`estatisticas.js`; testes unitários de `H`, `urlSegura` (23 entradas maliciosas), `imgSegura`, `mailtoSeguro`, `numSeguro`, `idSeguro`; pasta pública sem arquivos sensíveis; varredura de segredos; `.gitignore`; ausência de dependências; integridade dos dados (HTML/esquemas perigosos em strings, imagens existentes, ids únicos, referências, placares/datas); sintaxe de todo JS e existência de todas as referências locais.

**Regressão visual/funcional (ferramenta ad hoc, fora do repositório):** 65 páginas/estados (todas as páginas, todos os 33 jogadores/históricos, todas as 22 partidas, ranking por temporada) comparados com o original, com data do sistema fixada.

---

## 5. Resultados

| Verificação | Original | Corrigido |
|---|---|---|
| Suíte de testes (25) | **11 falharam**, 5 ignorados (dependem do arquivo novo `seguranca.js`), 9 passaram² | **25 passaram, 0 falhas** |
| XSS com dados adulterados | **Executa** (16 execuções só na página inicial) | **0 execuções** |
| `jogos.html#0x14` | Abre a partida 20 | Lista todos os jogos |
| Cabeçalhos de segurança | Nenhum configurado | Todos presentes |
| DOM renderizado, 65 páginas/estados | — | **0 diferenças** |
| Screenshots 22 (desktop 1280px + mobile 390px) | — | **0 diferenças** (pixel a pixel), com e sem CSP |
| Erros de JavaScript | 0 | 0 |

### Resultado do build
O projeto é estático e **não possui etapa de build** (sem `package.json`). O equivalente foi validado: sintaxe de todos os JS válida, todas as referências locais (HTML e CSS) existem e o site carrega e funciona sob os novos cabeçalhos sem erros nem violações de CSP em recursos próprios. A única referência ausente é `fonts/Norse.ttf`, que é **fonte de fallback** na mesma regra `@font-face` (o `.otf` existe e carrega primeiro), portanto não é defeito. As imagens `img/titulos/*.jpg` também não existem e continuam sendo removidas pelo comportamento original (agora via JS).

² *Uma das 11 falhas (referências locais) ocorre no original apenas porque o teste reconhece o novo atributo `data-rm`, que substituiu o `onerror` inline; as outras 10 são falhas de segurança reais.*

---

## 6. Comparativo de segurança

| Aspecto | Antes | Depois |
|---|---|---|
| Cabeçalhos HTTP / CSP | Nenhum (apenas padrões da Vercel) | CSP, HSTS, nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy, COOP |
| Clickjacking | Possível | Bloqueado |
| Saída de dados em HTML | Sem codificação | Toda saída codificada/validada |
| Links vindos de dados | Qualquer esquema | Só `https://` ou páginas internas |
| Caminhos de imagem | Qualquer valor | Só `img/` e `img elenco/` |
| Parâmetros de URL | Seguros, sem validação | Validados (`?id=`, `#hash` estrito) |
| `ads.txt` | Ausente | Presente |
| `.gitignore` | Ausente | Presente |
| Testes de segurança automatizados | Nenhum | 25 |
| Scripts inline/`on*=` | 3 (`onerror`) | 0 |

---

## 7. Observações sobre compatibilidade (SEO, AdSense, responsividade)

- **SEO:** URLs, títulos, textos e estrutura HTML inalterados (DOM idêntico). Não foi adicionado `cleanUrls`/redirecionamento.
- **AdSense:** o script, o ID e a posição no `<head>` não foram alterados; a CSP segue a orientação do Google (sem lista de domínios). Só foi possível **simular** o comportamento (sem rede); a confirmação com anúncios reais está na seção 10.
- **Responsividade:** CSS intocado; screenshots mobile idênticos.
- **`Permissions-Policy`** não bloqueia APIs do Privacy Sandbox/anúncios (apenas câmera, microfone, geolocalização, pagamento e USB).

---

## 8. Riscos residuais

- **R1 — CSP permissiva em scripts (consequência do AdSense).** `script-src` aceita `https:`, `'unsafe-inline'` e `'unsafe-eval'`. Se no futuro surgir uma falha de injeção, a CSP não a conterá sozinha. Mitigado pela codificação de saída e pelos testes. Evolução possível: CSP baseada em *nonce* + `'strict-dynamic'` via Routing Middleware da Vercel (exige validar com anúncios reais antes).
- **R2 — `style-src 'unsafe-inline'`:** necessário porque o site usa `style="…"` inline (HTML e JS). Risco baixo; remover exigiria alterar o layout/HTML.
- **R3 — Integridade dos dados depende do controle de acesso ao repositório.** Todo o conteúdo (jogos, estatísticas, jogadores) está em arquivos JS públicos. Quem tiver permissão de escrita pode alterá-los; não há assinatura nem servidor. Os testes de dados ajudam a detectar erros, mas não substituem proteção da conta/branch (seção 10).
- **R4 — Dados pessoais públicos por design:** nomes completos, apelidos, números, fotos, Instagram pessoal e biografias, incluindo pessoas menores de idade (o texto fala em jogadores de 15 a 19 anos). Não é falha de código, é questão de **LGPD** (consentimento, em especial dos responsáveis por menores) fora do alcance técnico desta auditoria.
- **R5 — QR Code Pix é uma imagem do repositório:** se alguém com acesso ao repositório/Vercel trocar a imagem, doações seriam desviadas. Mitigação: proteção de contas e revisão de PRs; conferir o QR periodicamente.
- **R6 — Aplicação de `X-Frame-Options`/`frame-ancestors 'self'`:** se algum dia for necessário incorporar o site em outro (ex.: ferramenta de pré-visualização), será preciso ajustar.
- **R7 — Limites desta auditoria:** testes só em Chromium; AdSense apenas simulado; **o site publicado não foi testado**, então não há evidência de como os cabeçalhos chegam de fato aos visitantes até o deploy e a conferência manual.

---

## 9. Recomendações futuras

1. Após o deploy, conferir os cabeçalhos em um scanner (ex.: securityheaders.com / Mozilla Observatory) e abrir o site com anúncios reais, observando o console por violações de CSP.
2. Rodar `node --test tests/*.test.js` antes de cada deploy (idealmente numa GitHub Action, sem custo e sem dependências).
3. Ativar a proteção de branch e exigir revisão em PRs que mexam em `*.js` de dados.
4. Se os dados passarem a vir de API, planilha ou formulário: **validar no servidor**, e manter o uso de `H()`/validadores (já cobertos por teste).
5. Avaliar CSP com *nonce* (R1) e/ou `Content-Security-Policy-Report-Only` com um coletor de relatórios para endurecer sem risco para os anúncios.
6. Criar página de **Política de Privacidade/Cookies** (exigência prática do programa AdSense e transparência LGPD) e avaliar consentimento para menores.
7. Considerar um arquivo `/.well-known/security.txt` com um contato para reporte de vulnerabilidades.
8. Se o domínio for personalizado e todos os subdomínios usarem HTTPS, avaliar `includeSubDomains` (e preload) no HSTS.
9. Remover da página Títulos a nota interna sobre `img/titulos/` quando as fotos forem enviadas (não alterado aqui por restrição).

---

## 10. Configurações externas para verificar manualmente

**Vercel**
- [ ] **Root Directory do projeto.** O `vercel.json` está em `Valhalla-site/`. Se o *Root Directory* na Vercel for `Valhalla-site`, está correto. Se for a raiz do repositório, o site não estaria na raiz da URL e o arquivo teria de ser movido. Confirme.
- [ ] Após o deploy, confirmar os cabeçalhos (`curl -I https://valhallafc.vercel.app`).
- [ ] A Vercel costuma enviar `Access-Control-Allow-Origin: *` em arquivos estáticos; como todo o conteúdo é público e não há cookies/sessão, o risco é nulo, mas não pude confirmar (sem acesso ao site publicado).
- [ ] *Deployment Protection* para *preview deployments* (URLs de preview ficam públicas por padrão e podem exibir anúncios fora do domínio autorizado).
- [ ] 2FA na conta Vercel; revisar membros do time e *Environment Variables* (o código não usa nenhuma, mas confirme que não há segredos desnecessários cadastrados).
- [ ] Se usar domínio próprio: HTTPS forçado, renovação do certificado, DNSSEC/CAA, e registro do domínio protegido (cadeado de transferência, 2FA no registrador).

**GitHub**
- [ ] 2FA obrigatório; proteção da branch `main` (PR + revisão); *Secret scanning* e *push protection*; revisar colaboradores/tokens/deploy keys e o histórico de commits (**só o conteúdo atual foi analisado; o histórico git não veio no zip** — um segredo apagado em commit antigo ainda estaria recuperável).
- [ ] Confirmar que o repositório não contém o `.zip`, relatórios internos ou dados pessoais além do site.

**Google AdSense**
- [ ] Verificar o `ads.txt` no painel (status "Autorizado") e que a URL do site esteja na lista de sites aprovados. Observação: o Google só rastreia `ads.txt` na raiz de um domínio; em `*.vercel.app` o comportamento pode ser limitado, e o arquivo vale plenamente num domínio próprio.
- [ ] Verificar anúncios reais após o deploy e a Central de Revisão de Anúncios; se houver queda de receita/anúncios em branco, reverter a CSP (basta remover o bloco em `vercel.json`) e investigar.

**Pix / dados pessoais**
- [ ] Conferir que o QR Pix atual está correto e que a chave cadastrada continua sendo a aleatória.
- [ ] Verificar consentimento de jogadores e responsáveis (menores) quanto a nome, foto e redes sociais.

---

## 11. Como reproduzir

```bash
# na raiz do repositório
node --test tests/*.test.js        # 25 testes (testes de navegador exigem Playwright; sem ele são ignorados)
SITE_DIR=/outro/caminho node --test tests/*.test.js   # testar outra cópia do site
```
