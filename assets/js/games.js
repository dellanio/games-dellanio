/*
 * Vitrine: um objeto por janela. Edite aqui para trocar textos, status e links.
 *
 * id      liga o jogo à capa desenhada em covers.js
 * file    nome que aparece na barra da janela
 * url     endereço do jogo; com null o botão vira "Em breve"
 * image   captura de tela (ex.: "assets/img/pianco.png"); substitui a capa desenhada
 * accent  cor da janela
 * tilt    inclinação em graus, como quadro pendurado na parede
 * genre   texto do cardápio
 * cat     aba da vitrine: 'estrategia', 'acao' ou 'novo' (só aparece em Todos)
 */
window.GAMES = [
  {
    id: 'pianco',
    cat: 'estrategia',
    file: 'PIANCO.EXE',
    title: 'PIANCÓ: Ferro e Mandacaru',
    blurb: 'Estratégia no sertão em pixel art 3/4: trabalhadores levam mercadorias de casa em casa e a vila cresce.',
    tags: ['Phaser', 'Pixel art', 'Estratégia'],
    status: 'Quase pronto',
    genre: 'Estratégia e logística',
    accent: '#ffb35c',
    tilt: -1.4,
    url: null,
    image: null
  },
  {
    id: 'cangaco',
    cat: 'estrategia',
    file: 'CANGACO.EXE',
    title: 'Cangaço Game',
    blurb: 'Campanha de estratégia em fases: primeiro pedra, depois ferro e carvão. Também tem partidas em salas online.',
    tags: ['Campanha', 'Multijogador', 'Sertão'],
    status: 'Em desenvolvimento',
    genre: 'Estratégia em campanha',
    accent: '#ff3d7f',
    tilt: 1.1,
    url: null,
    image: null
  },
  {
    id: 'bomb',
    cat: 'acao',
    file: 'BOMB_ARENA.EXE',
    title: 'AI Bomb Arena',
    blurb: 'Arena de bombas em que cada personagem tem quatro poderes, e o especial só pode ser usado uma vez por partida.',
    tags: ['Arena', '4 poderes', 'Celular'],
    status: 'Em design',
    genre: 'Arena e ação',
    accent: '#8bff5a',
    tilt: -0.6,
    url: null,
    image: null
  },
  {
    id: 'poeira',
    cat: 'acao',
    file: 'POEIRA.EXE',
    title: 'Poeira e Pólvora',
    blurb: 'Ação em low-poly, sem assets externos, com dois níveis. O cooperativo local para dois jogadores está nos planos.',
    tags: ['Three.js', 'TypeScript', 'Low-poly'],
    status: 'Em desenvolvimento',
    genre: 'Ação low-poly',
    accent: '#ffd23f',
    tilt: 1.3,
    url: null,
    image: null
  },
  {
    id: 'rts',
    cat: 'estrategia',
    file: 'REINO_3D.EXE',
    title: 'RTS Medieval 3D',
    blurb: 'Protótipo de estratégia em tempo real ambientado num reino medieval em 3D.',
    tags: ['3D', 'RTS', 'Protótipo'],
    status: 'Protótipo',
    genre: 'Estratégia em tempo real',
    accent: '#2de2ff',
    tilt: -1,
    url: null,
    image: null
  },
  {
    id: 'next',
    cat: 'novo',
    file: 'NOVO_JOGO.EXE',
    title: 'Próximo jogo',
    blurb: 'Tem jogo novo saindo do forno. Esta janela fica guardada para ele.',
    tags: ['Segredo'],
    status: 'Em breve',
    genre: null,
    accent: '#a77bff',
    tilt: 0.8,
    url: null,
    image: null,
    placeholder: true
  }
];
