// ==========================================
// VALHALLA FC — HISTÓRICO DE JOGOS
// Jogos do mais novo para o mais antigo.
//
// gv = gols do Valhalla
// ga = gols do adversário
// r = V (vitória), E (empate), D (derrota)
//
// Assistências: assistencias: [{ j: "felipe", qtd: 2 }] (exemplo; preencher com dados reais).
// Use [] se nenhuma assistência ocorreu e omita o campo se não houver registro.
//
// Escalação:
// pos = GOL, FIX, ALE, ALD ou PIV
// j = ID do jogador
// res = substituto
// num = número utilizado no jogo
// ==========================================

const JOGOS = [

  // ==========================================
  // COPA FJU — 3ª EDIÇÃO
  // ==========================================

  {
    id: 24,
    adversario: 'Alto Alegre Azul Claro',
    escudo: 'img/escudo_azulclaro.jpeg',
    gv: 1,
    ga: 5,
    competicao: 'Copa FJU – 3ª edição',
    fase: '1ª rodada – Fase de Grupos (jogo atrasado)',
    data: '06/12/2026',
    horario: '17:00',
    local: 'CEU Alto Alegre',
    gols: [
      { j: 'felipe', nome: 'Felipe Viana', qtd: 1 }
    ],
    assistencias: [
      { j: 'guilherme-69', qtd: 1 }
    ],
    escalacao: [
      { pos: 'GOL', j: 'jonas' },
      { pos: 'FIX', j: 'edu' },
      { pos: 'ALE', j: 'mateus' },
      { pos: 'ALD', j: 'felipe', res: 'guilherme-69' },
      { pos: 'PIV', j: 'thiago' }
    ]
  },

  {
    id: 23,
    adversario: 'Hooligans',
    escudo: 'img/escudo_hooligans.jpeg',
    gv: 3,
    ga: 0,
    competicao: 'Copa FJU – 3ª edição',
    fase: '5ª rodada – Fase de Grupos',
    data: '06/12/2026',
    local: 'CEU Alto Alegre',
    obs: 'Vitória por W.O.'
  },

  {
    id: 20,
    adversario: 'Teimosos',
    escudo: 'img/escudo_teimosos.jpeg',
    gv: 7,
    ga: 2,
    competicao: 'Copa FJU – 3ª edição',
    fase: '4ª rodada – Fase de Grupos',
    data: '29/11/2026',
    horario: '17:00',
    local: 'CEU Alto Alegre',
    gols: [
      { j: 'thiago', nome: 'Thiago Roberto', qtd: 5 },
      { j: 'edu', nome: 'Edu', qtd: 2 }
    ],
    escalacao: [
      { pos: 'GOL', j: 'luan-01', num: '01' },
      { pos: 'FIX', j: 'edu' },
      { pos: 'ALE', j: 'mateus' },
      { pos: 'ALD', j: 'felipe' },
      { pos: 'PIV', j: 'thiago' }
    ]
  },

  {
    id: 19,
    adversario: 'Astro E.C.',
    escudo: 'img/escudo_astro.jpeg',
    gv: 5,
    ga: 8,
    competicao: 'Copa FJU – 3ª edição',
    fase: '3ª rodada – Fase de Grupos',
    data: '01/11/2026',
    horario: '17:30',
    local: 'CEU Alto Alegre',
    gols: [
      { j: 'thiago', nome: 'Thiago Roberto', qtd: 4 },
      { j: 'felipe', nome: 'Felipe Viana', qtd: 1 }
    ],
    desfalques: 'Kelven, Jhow, Vitor Hugo, Edu, Julio Neguinho, Mateus e João Bigode',
    escalacao: [
      { pos: 'GOL', j: 'yago' },
      { pos: 'FIX', j: 'gui' },
      { pos: 'ALD', j: 'felipe' },
      { pos: 'ALE', j: 'gustavo', res: 'rafael' },
      { pos: 'PIV', j: 'thiago' }
    ]
  },

  {
    id: 9,
    adversario: 'Manicos',
    escudo: 'img/escudo_manicos.jpeg',
    gv: 6,
    ga: 1,
    competicao: 'Copa FJU – 3ª edição',
    fase: '2ª rodada – Fase de Grupos',
    data: '18/10/2026',
    horario: '17:00',
    local: 'CEU Alto Alegre',
    gols: [
      { j: 'thiago', nome: 'Thiago Roberto', qtd: 2 },
      { j: 'neguinho', nome: 'Julio Neguinho', qtd: 4 }
    ],
    desfalques: 'Vitor Hugo e Kelven',
    escalacao: [
      { pos: 'GOL', j: 'jhow' },
      { pos: 'FIX', j: 'gui', res: 'bigode' },
      { pos: 'ALD', j: 'neguinho' },
      { pos: 'ALE', j: 'mateus', res: 'edu' },
      { pos: 'PIV', j: 'felipe', res: 'thiago' }
    ]
  },

  {
    id: 8,
    adversario: 'A. A. Alto Alegre',
    escudo: 'img/escudo_altoalegre.jpeg',
    gv: 4,
    ga: 5,
    competicao: 'Copa FJU – 3ª edição',
    fase: '1ª rodada – Fase de Grupos',
    data: '11/10/2026',
    horario: '16:00',
    local: 'CEU Alto Alegre',
    gols: [
      { j: 'gui', nome: 'Gui', qtd: 3 },
      { j: 'felipe', nome: 'Felipe', qtd: 1 }
    ],
    desfalques: 'Kelven (derrame articular), Jhow (lesão no braço), Vitor Hugo (lesão no braço)',
    escalacao: [
      { pos: 'GOL', j: 'yago' },
      { pos: 'ALD', j: 'neguinho' },
      { pos: 'ALE', j: 'gui', num: 6 },
      { pos: 'PIV', j: 'thiago', res: 'edu' },
      { pos: 'PIV', j: 'felipe', res: 'bigode' }
    ]
  },

  // ==========================================
  // TRIANGULAR LIGA VALHALLA 2026
  // ==========================================

  {
    id: 7,
    adversario: 'Hooligans',
    escudo: 'img/escudo_hooligans.jpeg',
    gv: 4,
    ga: 3,
    competicao: 'Triangular Liga Valhalla 2026',
    data: '06/09/2026',
    horario: '18:00',
    obs: 'Com o empate contra o Manicos, o Valhalla fechou o triangular campeão, com 4 pontos.',
    gols: [
      { j: 'edu', nome: 'Eduardo Pinheiro', qtd: 1 },
      { j: 'bigode', nome: 'João Bigode', qtd: 2 },
      { j: 'neguinho', nome: 'Julio Neguinho', qtd: 1 }
    ]
  },

  {
    id: 6,
    adversario: 'Manicos',
    escudo: 'img/escudo_manicos.jpeg',
    gv: 6,
    ga: 6,
    competicao: 'Triangular Liga Valhalla 2026',
    data: '06/09/2026',
    horario: '17:00',
    gols: [
      { j: 'thiago', nome: 'Thiago Roberto', qtd: 2 },
      { j: 'felipe', nome: 'Felipe Viana', qtd: 1 },
      { j: 'jhow', nome: 'Jhow Ribeiro', qtd: 1 },
      { j: 'kelven', nome: 'Kelven Rhuan', qtd: 2 }
    ]
  },

  // ==========================================
  // AMISTOSOS — 2026
  // ==========================================

  {
    id: 18,
    adversario: 'Boavista FC',
    escudo: 'img/escudo_boavista.jpg',
    gv: 1,
    ga: 8,
    competicao: 'Amistoso',
    data: '30/08/2026',
    horario: '17:00',
    local: 'Campo neutro',
    gols: [
      { j: 'thiago', nome: 'Thiago Roberto', qtd: 1 }
    ]
  },

  {
    id: 16,
    adversario: 'A. A. Alto Alegre',
    escudo: 'img/escudo_altoalegre.jpeg',
    gv: 3,
    ga: 4,
    competicao: 'Amistoso',
    data: '02/08/2026',
    horario: '17:00',
    local: 'Fora de casa',
    gols: [
      { j: 'gui', nome: 'Guilherme Santana', qtd: 1 },
      { j: 'neguinho', nome: 'Julio Neguinho', qtd: 1 },
      { j: 'calebe', nome: 'Calebe Ferreira', qtd: 1 }
    ]
  },

  {
    id: 15,
    adversario: 'Astro E.C.',
    escudo: 'img/escudo_astro.jpeg',
    gv: 2,
    ga: 2,
    competicao: 'Amistoso',
    data: '19/07/2026',
    horario: '17:00',
    local: 'Campo neutro',
    disputaPenaltis: {
      gv: 3,
      ga: 2
    },
    obs: 'Vitória do Valhalla na disputa de pênaltis por 3 a 2.',
    gols: [
      { j: 'thiago', nome: 'Thiago Roberto', qtd: 1 },
      { j: 'kelven', nome: 'Kelven Rhuan', qtd: 1 }
    ]
  },

  // ==========================================
  // CONTRAS — 2026
  // ==========================================

  {
    id: 17,
    adversario: 'Hooligans FC',
    escudo: 'img/escudo_hooligans.jpeg',
    gv: 10,
    ga: 12,
    competicao: 'Contra',
    data: '16/08/2026',
    horario: '17:00',
    local: 'Casa',
    gols: [
      { j: 'thiago', nome: 'Thiago Roberto', qtd: 4 },
      { j: 'kelven', nome: 'Kelven Rhuan', qtd: 4 },
      { j: 'neguinho', nome: 'Julio Neguinho', qtd: 1 },
      { contra: true, nome: 'Gol contra', qtd: 1 }
    ]
  },

  {
    id: 14,
    adversario: 'Astro E.C.',
    escudo: 'img/escudo_astro.jpeg',
    gv: 19,
    ga: 12,
    competicao: 'Contra',
    data: '21/06/2026',
    horario: '17:00',
    local: 'Casa',
    gols: [
      { j: 'thiago', nome: 'Thiago Roberto', qtd: 5 },
      { j: 'gui', nome: 'Guilherme Santana', qtd: 1 },
      { j: 'neguinho', nome: 'Julio Neguinho', qtd: 4 },
      { j: 'kelven', nome: 'Kelven Rhuan', qtd: 3 },
      { j: 'edu', nome: 'Eduardo Pinheiro', qtd: 6 }
    ]
  },

  // ==========================================
  // COPA FJU — 2ª EDIÇÃO
  // ==========================================

  {
    id: 5,
    adversario: 'Sporting Magnatas',
    escudo: 'img/escudo_magnatas.jpg',
    gv: 6,
    ga: 8,
    competicao: 'Copa FJU 2026 – 2ª edição',
    fase: 'Final',
    data: '31/05/2026',
    horario: '17:00',
    local: 'Campo neutro',
    obs: 'Vice-campeão da Copa FJU 2026 – 2ª edição.',
    gols: [
      { j: 'thiago', nome: 'Thiago Roberto', qtd: 2 },
      { j: 'neguinho', nome: 'Julio Neguinho', qtd: 2 },
      { j: 'edu', nome: 'Eduardo Pinheiro', qtd: 1 },
      { j: 'luan', nome: 'Luan Sousa', qtd: 1 }
    ]
  },

  {
    id: 13,
    adversario: 'Força Jovem Universal',
    escudo: 'img/escudo_fju.jfif',
    gv: 5,
    ga: 8,
    competicao: 'Copa FJU 2026 – 2ª edição',
    data: '24/05/2026',
    horario: '10:00',
    local: 'Fora de casa',
    gols: [
      { j: 'bigode', nome: 'João Bigode', qtd: 1 },
      { j: 'kelven', nome: 'Kelven Rhuan', qtd: 2 },
      { j: 'thiago', nome: 'Thiago Roberto', qtd: 1 },
      { j: 'neguinho', nome: 'Julio Neguinho', qtd: 1 }
    ]
  },

  {
    id: 12,
    adversario: 'Astro E.C.',
    escudo: 'img/escudo_astro.jpeg',
    gv: 9,
    ga: 4,
    competicao: 'Copa FJU 2026 – 2ª edição',
    data: '24/05/2026',
    horario: '00:00',
    local: 'Casa',
    gols: [
      { j: 'thiago', nome: 'Thiago Roberto', qtd: 4 },
      { j: 'kelven', nome: 'Kelven Rhuan', qtd: 2 },
      { j: 'neguinho', nome: 'Julio Neguinho', qtd: 2 },
      { j: 'edu', nome: 'Eduardo Pinheiro', qtd: 1 }
    ]
  },

  {
    id: 11,
    adversario: 'Sporting Magnatas',
    escudo: 'img/escudo_magnatas.jpg',
    gv: 11,
    ga: 9,
    competicao: 'Copa FJU 2026 – 2ª edição',
    data: '26/04/2026',
    horario: '10:00',
    local: 'Fora de casa',
    gols: [
      { j: 'gustavo', nome: 'Gustavo Araújo', qtd: 2 },
      { j: 'kelven', nome: 'Kelven Rhuan', qtd: 3 },
      { j: 'luan', nome: 'Luan Sousa', qtd: 2 },
      { j: 'thiago', nome: 'Thiago Roberto', qtd: 4 }
    ]
  },

  // ==========================================
  // OUTROS JOGOS — 2026
  // ==========================================

  {
    id: 4,
    adversario: 'Sporting Magnatas',
    escudo: 'img/escudo_magnatas.jpg',
    gv: 5,
    ga: 5,
    competicao: 'Estreia da camisa oficial',
    data: '03/04/2026',
    horario: '10:00',
    local: 'Casa',
    obs: 'Primeiro jogo com a camisa vermelha, preta e dourada.',
    gols: [
      { j: 'thiago', nome: 'Thiago Roberto', qtd: 1 },
      { j: 'neguinho', nome: 'Julio Neguinho', qtd: 3 },
      { j: 'bigode', nome: 'João Bigode', qtd: 1 }
    ]
  },

  {
    id: 10,
    adversario: 'Astro E.C.',
    escudo: 'img/escudo_astro.jpeg',
    gv: 15,
    ga: 20,
    competicao: 'Amistoso',
    data: '22/02/2026',
    horario: '11:00',
    local: 'Casa',
    gols: [
      { j: 'carlos-daniel', nome: 'Carlos Daniel', qtd: 5 },
      { j: 'felipe', nome: 'Felipe Viana', qtd: 3 },
      { j: 'davi', nome: 'Davi', qtd: 3 },
      { j: 'pedro', nome: 'Pedro', qtd: 2 },
      { j: 'gustavo', nome: 'Gustavo Araújo', qtd: 2 }
    ]
  },

  // ==========================================
  // HISTÓRICO — 2025
  // ==========================================

  {
    "id": 3,
    "adversario": "Astro E.C.",
    "escudo": "img/escudo_astro.jpeg",
    "gv": 8,
    "ga": 3,
    "competicao": "Copa FJU 2025 – 1ª edição",
    "data": "14/12/2025",
    "horario": "17:00",
    "local": "Casa",
    "gols": [
      {
        "j": "allan",
        "nome": "Allan",
        "qtd": 3
      },
      {
        "j": "kelven",
        "nome": "Kelven Rhuan",
        "qtd": 2
      },
      {
        "j": "thiago",
        "nome": "Thiago Roberto",
        "qtd": 3
      }
    ],
    "fase": "Final",
    "obs": "Primeiro título da história do clube, depois da desistência das outras equipes."
  },

  {
    "id": 21,
    "adversario": "Astro E.C.",
    "escudo": "img/escudo_astro.jpeg",
    "gv": 5,
    "ga": 7,
    "competicao": "Copa FJU 2025 – 1ª edição",
    "data": "30/11/2025",
    "horario": "17:00",
    "local": "Fora de casa",
    "gols": [
      {
        "j": "kelven",
        "nome": "Kelven Rhuan",
        "qtd": 2
      },
      {
        "j": "thiago",
        "nome": "Thiago Roberto",
        "qtd": 3
      }
    ],
    "fase": "Fase de Grupos"
  },

  {
    "id": 2,
    "adversario": "Astro E.C.",
    "escudo": "img/escudo_astro.jpeg",
    "gv": 6,
    "ga": 5,
    "competicao": "Astro Cup 2025",
    "data": "14/09/2025",
    "horario": "17:00",
    "local": "Casa",
    "gols": [
      {
        "j": "kelven",
        "nome": "Kelven Rhuan",
        "qtd": 2
      },
      {
        "j": "thiago",
        "nome": "Thiago Roberto",
        "qtd": 2
      },
      {
        "j": "gui",
        "nome": "Guilherme Santana",
        "qtd": 2
      }
    ],
    "fase": "Fase de Grupos",
    "obs": "Depois deste jogo, o Valhalla deixou o torneio por adiamentos e falta de jogadores."
  },

  {
    "id": 22,
    "adversario": "Astro E.C.",
    "escudo": "img/escudo_astro.jpeg",
    "gv": 7,
    "ga": 5,
    "competicao": "Amistoso",
    "data": "17/08/2025",
    "horario": "17:00",
    "local": "Casa",
    "gols": [
      {
        "j": "gui",
        "nome": "Guilherme Santana",
        "qtd": 2
      },
      {
        "j": "riquelmy-s",
        "nome": "Riquelmy S.",
        "qtd": 4
      },
      {
        "j": "arthur-s",
        "nome": "Arthur S.",
        "qtd": 1
      }
    ]
  },

  {
    "id": 1,
    "adversario": "Fluxo",
    "escudo": "img/escudo_fluxo.png",
    "r": "D",
    "competicao": "Amistoso",
    "data": "03/08/2025",
    "horario": "17:00",
    "local": "Casa",
    "obs": "Primeiro jogo da história. Placar não confirmado."
  }

];

// Escalações históricas transcritas do PDF.
const ESCALACOES_HISTORICAS = {
  "7": {
    "escalacao": [
      {
        "j": "jonas",
        "pos": "GOL",
        "x": 50.0,
        "y": 88.0
      },
      {
        "j": "kelven",
        "pos": "LINHA",
        "x": 50.0,
        "y": 62.67
      },
      {
        "j": "neguinho",
        "pos": "LINHA",
        "x": 33.33,
        "y": 37.33
      },
      {
        "j": "bigode",
        "pos": "LINHA",
        "x": 66.67,
        "y": 37.33
      },
      {
        "j": "edu",
        "pos": "LINHA",
        "x": 50.0,
        "y": 12.0
      }
    ],
    "reservas": [],
    "modalidade": "futsal",
    "formacao": "1-2-1"
  },
  "6": {
    "escalacao": [
      {
        "j": "jonas",
        "pos": "GOL",
        "x": 50.0,
        "y": 88.0
      },
      {
        "j": "felipe",
        "pos": "LINHA",
        "x": 50.0,
        "y": 62.67
      },
      {
        "j": "calebe",
        "pos": "LINHA",
        "x": 33.33,
        "y": 37.33
      },
      {
        "j": "mateus",
        "pos": "LINHA",
        "x": 66.67,
        "y": 37.33
      },
      {
        "j": "thiago",
        "pos": "LINHA",
        "x": 50.0,
        "y": 12.0
      }
    ],
    "reservas": [
      "jhow",
      "kelven",
      "vitor-hugo",
      "luan"
    ],
    "modalidade": "futsal",
    "formacao": "1-2-1"
  },
  "18": {
    "escalacao": [
      {
        "j": "jonas",
        "pos": "GOL",
        "x": 50.0,
        "y": 88.0
      },
      {
        "j": "isaque",
        "pos": "LINHA",
        "x": 20.0,
        "y": 69.0
      },
      {
        "j": "tavares",
        "pos": "LINHA",
        "x": 40.0,
        "y": 69.0
      },
      {
        "j": "felipe",
        "pos": "LINHA",
        "x": 60.0,
        "y": 69.0
      },
      {
        "j": "calebe",
        "pos": "LINHA",
        "x": 80.0,
        "y": 69.0
      },
      {
        "j": "luan",
        "pos": "LINHA",
        "x": 50.0,
        "y": 50.0
      },
      {
        "j": "edu",
        "pos": "LINHA",
        "x": 33.33,
        "y": 31.0
      },
      {
        "j": "neguinho",
        "pos": "LINHA",
        "x": 66.67,
        "y": 31.0
      },
      {
        "j": "felipe-santos",
        "pos": "LINHA",
        "x": 25.0,
        "y": 12.0
      },
      {
        "j": "thiago",
        "pos": "LINHA",
        "x": 50.0,
        "y": 12.0
      },
      {
        "j": "bigode",
        "pos": "LINHA",
        "x": 75.0,
        "y": 12.0
      }
    ],
    "reservas": [
      "lucas-s",
      "jhow"
    ],
    "modalidade": "campo",
    "formacao": "4-1-2-3"
  },
  "17": {
    "escalacao": [
      {
        "j": "felipe",
        "pos": "GOL",
        "x": 50.0,
        "y": 88.0
      },
      {
        "j": "kelven",
        "pos": "LINHA",
        "x": 50.0,
        "y": 62.67
      },
      {
        "j": "neguinho",
        "pos": "LINHA",
        "x": 33.33,
        "y": 37.33
      },
      {
        "j": "edu",
        "pos": "LINHA",
        "x": 66.67,
        "y": 37.33
      },
      {
        "j": "thiago",
        "pos": "LINHA",
        "x": 50.0,
        "y": 12.0
      }
    ],
    "reservas": [
      "calebe"
    ],
    "modalidade": "futsal",
    "formacao": "1-2-1"
  },
  "16": {
    "escalacao": [
      {
        "j": "jhow",
        "pos": "GOL",
        "x": 50.0,
        "y": 88.0
      },
      {
        "j": "isaque",
        "pos": "LINHA",
        "x": 20.0,
        "y": 62.67
      },
      {
        "j": "tavares",
        "pos": "LINHA",
        "x": 40.0,
        "y": 62.67
      },
      {
        "j": "felipe",
        "pos": "LINHA",
        "x": 60.0,
        "y": 62.67
      },
      {
        "j": "gui",
        "pos": "LINHA",
        "x": 80.0,
        "y": 62.67
      },
      {
        "j": "bigode",
        "pos": "LINHA",
        "x": 20.0,
        "y": 37.33
      },
      {
        "j": "caio",
        "pos": "LINHA",
        "x": 40.0,
        "y": 37.33
      },
      {
        "j": "edu",
        "pos": "LINHA",
        "x": 60.0,
        "y": 37.33
      },
      {
        "j": "neguinho",
        "pos": "LINHA",
        "x": 80.0,
        "y": 37.33
      },
      {
        "j": "kelven",
        "pos": "LINHA",
        "x": 33.33,
        "y": 12.0
      },
      {
        "j": "thiago",
        "pos": "LINHA",
        "x": 66.67,
        "y": 12.0
      }
    ],
    "reservas": [
      "calebe"
    ],
    "modalidade": "campo",
    "formacao": "4-4-2"
  },
  "15": {
    "escalacao": [
      {
        "j": "yago",
        "pos": "GOL",
        "x": 50.0,
        "y": 88.0
      },
      {
        "j": "gustavo",
        "pos": "LINHA",
        "x": 20.0,
        "y": 69.0
      },
      {
        "j": "tavares",
        "pos": "LINHA",
        "x": 40.0,
        "y": 69.0
      },
      {
        "j": "felipe",
        "pos": "LINHA",
        "x": 60.0,
        "y": 69.0
      },
      {
        "j": "gui",
        "pos": "LINHA",
        "x": 80.0,
        "y": 69.0
      },
      {
        "j": "mateus",
        "pos": "LINHA",
        "x": 50.0,
        "y": 50.0
      },
      {
        "j": "bigode",
        "pos": "LINHA",
        "x": 25.0,
        "y": 31.0
      },
      {
        "j": "edu",
        "pos": "LINHA",
        "x": 50.0,
        "y": 31.0
      },
      {
        "j": "neguinho",
        "pos": "LINHA",
        "x": 75.0,
        "y": 31.0
      },
      {
        "j": "kelven",
        "pos": "LINHA",
        "x": 33.33,
        "y": 12.0
      },
      {
        "j": "thiago",
        "pos": "LINHA",
        "x": 66.67,
        "y": 12.0
      }
    ],
    "reservas": [
      "luan"
    ],
    "modalidade": "campo",
    "formacao": "4-1-3-2"
  },
  "14": {
    "escalacao": [
      {
        "j": "rafael",
        "pos": "GOL",
        "x": 50.0,
        "y": 88.0
      },
      {
        "j": "felipe",
        "pos": "LINHA",
        "x": 50.0,
        "y": 62.67
      },
      {
        "j": "kelven",
        "pos": "LINHA",
        "x": 33.33,
        "y": 37.33
      },
      {
        "j": "gui",
        "pos": "LINHA",
        "x": 66.67,
        "y": 37.33
      },
      {
        "j": "thiago",
        "pos": "LINHA",
        "x": 50.0,
        "y": 12.0
      }
    ],
    "reservas": [
      "gustavo",
      "yago",
      "edu",
      "neguinho"
    ],
    "modalidade": "futsal",
    "formacao": "1-2-1"
  },
  "5": {
    "escalacao": [
      {
        "j": "felipe",
        "pos": "GOL",
        "x": 50.0,
        "y": 88.0
      },
      {
        "j": "kelven",
        "pos": "LINHA",
        "x": 50.0,
        "y": 62.67
      },
      {
        "j": "edu",
        "pos": "LINHA",
        "x": 33.33,
        "y": 37.33
      },
      {
        "j": "luan",
        "pos": "LINHA",
        "x": 66.67,
        "y": 37.33
      },
      {
        "j": "thiago",
        "pos": "LINHA",
        "x": 50.0,
        "y": 12.0
      }
    ],
    "reservas": [
      "bigode",
      "neguinho"
    ],
    "modalidade": "futsal",
    "formacao": "1-2-1"
  },
  "13": {
    "escalacao": [
      {
        "j": "felipe",
        "pos": "GOL",
        "x": 50.0,
        "y": 88.0
      },
      {
        "j": "neguinho",
        "pos": "LINHA",
        "x": 33.33,
        "y": 62.67
      },
      {
        "j": "bigode",
        "pos": "LINHA",
        "x": 66.67,
        "y": 62.67
      },
      {
        "j": "kelven",
        "pos": "LINHA",
        "x": 50.0,
        "y": 37.33
      },
      {
        "j": "edu",
        "pos": "LINHA",
        "x": 50.0,
        "y": 12.0
      }
    ],
    "reservas": [
      "thiago"
    ],
    "modalidade": "futsal",
    "formacao": "2-1-1"
  },
  "12": {
    "escalacao": [
      {
        "j": "felipe",
        "pos": "GOL",
        "x": 50.0,
        "y": 88.0
      },
      {
        "j": "neguinho",
        "pos": "LINHA",
        "x": 33.33,
        "y": 62.67
      },
      {
        "j": "bigode",
        "pos": "LINHA",
        "x": 66.67,
        "y": 62.67
      },
      {
        "j": "kelven",
        "pos": "LINHA",
        "x": 50.0,
        "y": 37.33
      },
      {
        "j": "thiago",
        "pos": "LINHA",
        "x": 50.0,
        "y": 12.0
      }
    ],
    "reservas": [
      "edu"
    ],
    "modalidade": "futsal",
    "formacao": "2-1-1"
  },
  "11": {
    "escalacao": [
      {
        "j": "felipe",
        "pos": "GOL",
        "x": 50.0,
        "y": 88.0
      },
      {
        "j": "kelven",
        "pos": "LINHA",
        "x": 50.0,
        "y": 62.67
      },
      {
        "j": "gustavo",
        "pos": "LINHA",
        "x": 33.33,
        "y": 37.33
      },
      {
        "j": "luan",
        "pos": "LINHA",
        "x": 66.67,
        "y": 37.33
      },
      {
        "j": "thiago",
        "pos": "LINHA",
        "x": 50.0,
        "y": 12.0
      }
    ],
    "reservas": [],
    "modalidade": "futsal",
    "formacao": "1-2-1"
  },
  "4": {
    "escalacao": [
      {
        "j": "jhow",
        "pos": "GOL",
        "x": 50.0,
        "y": 88.0
      },
      {
        "j": "neguinho",
        "pos": "LINHA",
        "x": 50.0,
        "y": 62.67
      },
      {
        "j": "felipe",
        "pos": "LINHA",
        "x": 33.33,
        "y": 37.33
      },
      {
        "j": "kelven",
        "pos": "LINHA",
        "x": 66.67,
        "y": 37.33
      },
      {
        "j": "thiago",
        "pos": "LINHA",
        "x": 50.0,
        "y": 12.0
      }
    ],
    "reservas": [
      "edu",
      "bigode",
      "neguinho"
    ],
    "modalidade": "futsal",
    "formacao": "1-2-1"
  },
  "10": {
    "escalacao": [
      {
        "j": "yago",
        "pos": "GOL",
        "x": 50.0,
        "y": 88.0
      },
      {
        "j": "felipe",
        "pos": "LINHA",
        "x": 50.0,
        "y": 62.67
      },
      {
        "j": "davi",
        "pos": "LINHA",
        "x": 33.33,
        "y": 37.33
      },
      {
        "j": "pedro",
        "pos": "LINHA",
        "x": 66.67,
        "y": 37.33
      },
      {
        "j": "carlos-daniel",
        "pos": "LINHA",
        "x": 50.0,
        "y": 12.0
      }
    ],
    "reservas": [
      "rafael",
      "gustavo"
    ],
    "modalidade": "futsal",
    "formacao": "1-2-1"
  },
  "3": {
    "escalacao": [
      {
        "j": "edson-s",
        "pos": "GOL",
        "x": 50.0,
        "y": 88.0
      },
      {
        "j": "kelven",
        "pos": "LINHA",
        "x": 50.0,
        "y": 62.67
      },
      {
        "j": "allan",
        "pos": "LINHA",
        "x": 33.33,
        "y": 37.33
      },
      {
        "j": "ruan-fju",
        "pos": "LINHA",
        "x": 66.67,
        "y": 37.33
      },
      {
        "j": "thiago",
        "pos": "LINHA",
        "x": 50.0,
        "y": 12.0
      }
    ],
    "reservas": [
      "rafael"
    ],
    "modalidade": "futsal",
    "formacao": "1-2-1"
  },
  "21": {
    "escalacao": [
      {
        "j": "kelven",
        "pos": "GOL",
        "x": 50.0,
        "y": 88.0
      },
      {
        "j": "felipe",
        "pos": "LINHA",
        "x": 33.33,
        "y": 50.0
      },
      {
        "j": "rafael",
        "pos": "LINHA",
        "x": 66.67,
        "y": 50.0
      },
      {
        "j": "thiago",
        "pos": "LINHA",
        "x": 50.0,
        "y": 12.0
      }
    ],
    "reservas": [],
    "modalidade": "futsal",
    "formacao": "2-1"
  },
  "2": {
    "escalacao": [
      {
        "j": "yago",
        "pos": "GOL",
        "x": 50.0,
        "y": 88.0
      },
      {
        "j": "felipe",
        "pos": "LINHA",
        "x": 33.33,
        "y": 62.67
      },
      {
        "j": "kelven",
        "pos": "LINHA",
        "x": 66.67,
        "y": 62.67
      },
      {
        "j": "gui",
        "pos": "LINHA",
        "x": 50.0,
        "y": 37.33
      },
      {
        "j": "thiago",
        "pos": "LINHA",
        "x": 50.0,
        "y": 12.0
      }
    ],
    "reservas": [
      "rafael",
      "gustavo",
      "diogo"
    ],
    "modalidade": "futsal",
    "formacao": "2-1-1"
  },
  "22": {
    "escalacao": [
      {
        "j": "gustavo-hashimoto",
        "pos": "GOL",
        "x": 50.0,
        "y": 88.0
      },
      {
        "j": "felipe",
        "pos": "LINHA",
        "x": 50.0,
        "y": 62.67
      },
      {
        "j": "luan",
        "pos": "LINHA",
        "x": 33.33,
        "y": 37.33
      },
      {
        "j": "gui",
        "pos": "LINHA",
        "x": 66.67,
        "y": 37.33
      },
      {
        "j": "carlos-daniel",
        "pos": "LINHA",
        "x": 50.0,
        "y": 12.0
      }
    ],
    "reservas": [
      "riquelmy-s",
      "arthur-s"
    ],
    "modalidade": "futsal",
    "formacao": "1-2-1"
  },
  "1": {
    "escalacao": [
      {
        "j": "gustavo-hashimoto",
        "pos": "GOL",
        "x": 50.0,
        "y": 88.0
      },
      {
        "j": "felipe",
        "pos": "LINHA",
        "x": 50.0,
        "y": 62.67
      },
      {
        "j": "gui",
        "pos": "LINHA",
        "x": 33.33,
        "y": 37.33
      },
      {
        "j": "davi",
        "pos": "LINHA",
        "x": 66.67,
        "y": 37.33
      },
      {
        "j": "carlos-daniel",
        "pos": "LINHA",
        "x": 50.0,
        "y": 12.0
      }
    ],
    "reservas": [
      "rafael",
      "gustavo"
    ],
    "modalidade": "futsal",
    "formacao": "1-2-1"
  }
};
JOGOS.forEach(j => { if (ESCALACOES_HISTORICAS[j.id]) Object.assign(j, ESCALACOES_HISTORICAS[j.id]); });

// Totais informados por temporada, sem atribuição a partidas.
const ASSISTENCIAS_TEMPORADA = { "2025": {}, "2026": { gui: 3, bigode: 3, mateus: 3, edu: 8, neguinho: 4, thiago: 4, felipe: 4, kelven: 17, luan: 5, rafael: 2, "guilherme-69": 1 } };


// ==========================================
// PRÓXIMOS JOGOS (aparecem na página inicial)
// Depois que o jogo acontecer, apague daqui e cadastre o resultado em JOGOS acima.
// Jogos com data já passada somem sozinhos da página inicial.
// ==========================================
const PROXIMOS = [
  { adversario: 'Alto Alegre Dragão Azul', escudo: 'img/escudo_altoalegre.jpeg', data: '13/12/2026' },
  { adversario: 'Manicos', escudo: 'img/escudo_manicos.jpeg', data: '20/12/2026' }
];
