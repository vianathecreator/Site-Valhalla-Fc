// Para cadastrar um jogador novo, copie uma linha e mude os dados.
// A página dele (jogador.html?id=...) é criada sozinha.

const F = 'img elenco/';

const JOGADORES = [
  {
    id: 'felipe',
    nome: 'Felipe Viana',
    num: 14,
    pos: ['Zagueiro', 'Pivô'],
    foto: F + 'felipe.jpeg',
    bio: 'Felipe iniciou sua trajetória no futebol aos 11 anos, na escolinha do São Caetano Azulão. Disputou a Champions League interna pelo São Caetano PSG, ficando em terceiro lugar. Saiu em 2020 devido à pandemia.\n\nEm 2022, ingressou no futsal do CEU Alto Alegre e disputou o InterCEUs da Prefeitura de São Paulo, sendo eliminado na primeira fase. Em 2023, defendeu o Todos Nós FC e conquistou dois festivais.\n\nEm 29 de julho de 2025, fundou o Valhalla FC, onde é presidente, capitão, designer gráfico e social media. Conquistou os dois títulos do clube. No terceiro ano do ensino médio, venceu um interclasse escolar e ficou com o bronze em outro. Em 2026, venceu o interclasse do curso, marcando na semifinal, convertendo sua cobrança de pênalti e marcando na final.',
    carreira: [ ['2019 – 2020', 'São Caetano Azulão'], ['2022 – 2023', 'Futsal CEU Alto Alegre'], ['2023', 'Todos Nós FC'], ['2025 – Atualmente', 'Valhalla FC'] ],
    titulos: [ ['2023', 'Dois festivais – Todos Nós FC'], ['2025', 'Copa FJU – Valhalla FC'], ['2026', 'Liga Valhalla – Valhalla FC'], ['3º ano do ensino médio', 'Interclasse escolar'], ['2026', 'Interclasse do curso'] ],
    redes: [ ['Instagram pessoal', '@felikmd', 'https://www.instagram.com/felikmd/'], ['Instagram profissional', '@vianathecreator', 'https://www.instagram.com/vianathecreator/'] ]
  },
  {
    id: 'kelven',
    nome: 'Kelven Rhuan',
    num: 10,
    pos: ['Meia-atacante', 'Fixo'],
    foto: F + 'kelven.jpeg',
    bio: 'Chegou como reforço e virou um dos grandes destaques da equipe. Marcou na final da Copa FJU 2025.'
  },
  {
    id: 'thiago',
    nome: 'Thiago Roberto',
    num: 9,
    pos: ['Centroavante', 'Pivô'],
    foto: F + 'THIAGO.jfif',
    bio: 'Chegou como reforço e virou um dos grandes destaques da equipe. Marcou na final da Copa FJU 2025.'
  },
  {
    id: 'edu',
    nome: 'Eduardo Pinheiro',
    apelido: 'Edu',
    num: 11,
    pos: ['Volante', 'Ala'],
    foto: F + 'edu.jpeg'
  },
  {
    id: 'bigode',
    nome: 'João Henrique',
    apelido: 'Bigode',
    num: 46,
    pos: ['Ponta', 'Ala'],
    foto: F + 'bigode.jpeg'
  },
  {
    id: 'gui',
    nome: 'Guilherme Santana',
    apelido: 'Gui',
    num: 6,
    pos: ['Meia', 'Lateral', 'Ala'],
    foto: F + 'gui.png',
    bio: 'Está no elenco desde os primeiros jogos do clube.'
  },
  {
    id: 'neguinho',
    nome: 'Júlio Silva',
    apelido: 'Neguinho',
    num: 77,
    pos: ['Meia', 'Ala'],
    foto: F + 'neguin.jfif'
  },
  {
    id: 'vitor',
    nome: 'Vitor Andrade',
    num: 8,
    pos: ['Meia', 'Ala'],
    foto: F + 'vitao.png'
  },
  {
    id: 'jhow',
    nome: 'Jhonata Ribeiro',
    apelido: 'Jhow',
    num: 4,
    pos: ['Zagueiro', 'Goleiro'],
    foto: F + 'jhow.png'
  },
  {
    id: 'yago',
    nome: 'Yago Farias',
    num: 28,
    pos: ['Goleiro'],
    foto: F + 'Yago.png',
    bio: 'Chegou como reforço depois dos primeiros jogos do clube.'
  },
  {
    id: 'mateus',
    nome: 'Mateus Gonçalves',
    num: 22,
    pos: ['Lateral', 'Ala'],
    foto: F + 'mateus.png'
  },
  {
    id: 'calebe',
    nome: 'Calebe Ferreira',
    num: 6,
    pos: ['Meia', 'Lateral', 'Ala'],
    foto: F + 'default.jfif'
  },
  {
    id: 'jonas',
    nome: 'Jonas Marcelo',
    num: 1,
    pos: ['Goleiro'],
    foto: F + 'default.jfif'
  },
  {
    id: 'caio',
    nome: 'Caio Silva',
    num: 8,
    pos: ['Zagueiro', 'Volante'],
    foto: F + 'default.jfif'
  },
  {
    id: 'tavares',
    nome: 'Felipe Tavares',
    num: 3,
    pos: ['Zagueiro', 'Volante'],
    foto: F + 'default.jfif'
  },
  {
    id: 'isaque',
    nome: 'Isaque Lopes',
    num: 12,
    pos: ['Lateral', 'Ponta'],
    foto: F + 'default.jfif'
  },
  {
    id: 'gustavo',
    nome: 'Gustavo Araújo',
    num: 7,
    pos: ['Zagueiro', 'Ala'],
    foto: F + 'default.jfif'
  },
  {
    id: 'rafael',
    nome: 'Rafael Santos',
    num: 17,
    pos: ['Ala'],
    foto: F + 'default.jfif'
  }
];
const HISTORICOS = [{"id": "felipe-santos", "nome": "Felipe Santos", "pos": ["Histórico"], "foto": "img elenco/default.jfif", "historico": true}, {"id": "lucas-s", "nome": "Lucas S.", "pos": ["Histórico"], "foto": "img elenco/default.jfif", "historico": true}, {"id": "vitor-hugo", "nome": "Vitor Hugo", "pos": ["Histórico"], "foto": "img elenco/default.jfif", "historico": true}, {"id": "davi", "nome": "Davi", "pos": ["Histórico"], "foto": "img elenco/default.jfif", "historico": true}, {"id": "pedro", "num": 10, "nome": "Pedro", "pos": ["Histórico"], "foto": "img elenco/default.jfif", "historico": true}, {"id": "carlos-daniel", "num": 8, "nome": "Carlos Daniel", "pos": ["Histórico"], "foto": "img elenco/default.jfif", "historico": true}, {"id": "edson-s", "nome": "Edson S.", "pos": ["Histórico"], "foto": "img elenco/default.jfif", "historico": true}, {"id": "allan", "nome": "Allan Neguinho", "pos": ["Histórico"], "foto": "img elenco/default.jfif", "historico": true}, {"id": "ruan-fju", "nome": "Ruan FJU", "pos": ["Histórico"], "foto": "img elenco/default.jfif", "historico": true}, {"id": "diogo", "nome": "Diogo", "pos": ["Histórico"], "foto": "img elenco/default.jfif", "historico": true}, {"id": "gustavo-hashimoto", "nome": "Gustavo Hashimoto", "pos": ["Histórico"], "foto": "img elenco/default.jfif", "historico": true}, {"id": "riquelmy-s", "nome": "Riquelmy S.", "pos": ["Histórico"], "foto": "img elenco/default.jfif", "historico": true}, {"id": "arthur-s", "nome": "Arthur S.", "pos": ["Histórico"], "foto": "img elenco/default.jfif", "historico": true}];

HISTORICOS.push({id: "luan", nome: "Luan Sousa", apelido: "Luan (18)", num: 18, pos: ["Histórico"], foto: F + "default.jfif", historico: true}, {id: "guilherme-69", nome: "Guilherme (69)", num: 69, pos: ["Histórico"], foto: F + "default.jfif", historico: true}, {id: "luan-01", nome: "Luan (01)", apelido: "Luan (01)", num: "01", pos: ["Goleiro"], foto: F + "default.jfif", historico: true});
