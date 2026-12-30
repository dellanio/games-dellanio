/*
 * Vitrine: um objeto por janela. Edite aqui para trocar textos, status e links.
 *
 * id      liga o jogo à capa desenhada em covers.js
 * file    nome que aparece na barra da janela
 * url     endereço do jogo; com null o botão vira "Em breve"
 * image   captura de tela (ex.: "assets/img/redwater.webp"); substitui a capa desenhada
 * accent  cor da janela
 * tilt    inclinação em graus, como quadro pendurado na parede
 * genre   texto do cardápio
 * cat     aba da vitrine: 'estrategia', 'acao' ou 'novo' (só aparece em Todos)
 */
window.GAMES = [
  {
    id: 'bomb',
    cat: 'acao',
    file: 'AI_BOMB.EXE',
    title: 'AI-BOMB',
    blurb: 'Arena de bombas em 3D com oito personagens, cada um com três poderes e um Especial. Tem seis arenas, partidas em equipe e campanha.',
    tags: ['Arena', '8 personagens', 'Celular'],
    status: 'No ar',
    genre: 'Arena e ação',
    accent: '#8bff5a',
    tilt: -1.2,
    url: 'https://aibomb.dellanio.com/',
    image: 'assets/img/ai-bomb.webp'
  },
  {
    id: 'domino',
    cat: 'estrategia',
    file: 'DOMINO_3D.EXE',
    title: 'Dominó 3D',
    blurb: 'Dominó mano a mano contra a IA, com peças em 3D. Três modos de jogo e um tema Brasil, com calçada portuguesa e mesa de praça.',
    tags: ['Three.js', 'Contra a IA', '3 modos'],
    status: 'No ar',
    genre: 'Mesa e estratégia',
    accent: '#2de2ff',
    tilt: 1.1,
    // Mesma cópia que o fliperama do boteco (dellanio.com) abre
    url: 'https://dellanio.com/arcade/dellgames/domino-3d/',
    image: 'assets/img/domino-3d.webp'
  },
  {
    id: 'redwater',
    cat: 'acao',
    file: 'REDWATER.EXE',
    title: 'RedWater',
    blurb: 'Tiroteio de faroeste em rolagem lateral: atravesse a cidade, lute em cima do trem e derrube o Capitão Voss e o Touro de Ferro.',
    tags: ['Faroeste', 'Arcade', 'Em inglês'],
    status: 'No ar',
    genre: 'Faroeste arcade',
    accent: '#ff8a3d',
    tilt: -0.7,
    url: 'redwater/',
    image: 'assets/img/redwater.webp'
  },
  {
    id: 'last-chance-earth',
    cat: 'acao',
    file: 'LAST_CHANCE.EXE',
    title: 'Last Chance: Earth',
    blurb: 'Ação de sobrevivência em 3D: a campanha Travessia tem cinco ruas, mira e disparo automáticos, entregas de drone e loja entre as ruas.',
    tags: ['3D', 'Ação', 'WebGL'],
    status: 'No ar',
    genre: 'Ação e sobrevivência',
    accent: '#86ead3',
    tilt: 0.9,
    url: 'last-chance-earth/',
    image: 'assets/img/last-chance-earth.webp'
  },
  {
    id: 'terra-brasilis',
    cat: 'estrategia',
    file: 'TERRA_BRASILIS.EXE',
    title: 'Terra Brasilis',
    blurb: 'Estratégia por turnos num mapa de hexágonos em 3D: escolha um dos 27 estados, explore os biomas do Brasil e atravesse seis eras.',
    tags: ['4X por turnos', '27 estados', 'Campanha'],
    status: 'No ar',
    genre: 'Estratégia 4X',
    accent: '#ffc845',
    tilt: 1.2,
    url: 'terra-brasilis/',
    image: 'assets/img/terra-brasilis.webp'
  },
  {
    id: 'espelho-magico',
    cat: 'novo',
    file: 'ESPELHO_MAGICO.EXE',
    title: 'Espelho Mágico',
    blurb: 'Escolha entre 14 brincadeiras em Clássicos, Natureza e Minha Casa Encantada. O vídeo não sai do navegador.',
    tags: ['Infantil', 'Câmera', 'No computador'],
    status: 'No ar',
    genre: 'Infantil com câmera',
    accent: '#5de3d8',
    tilt: -0.9,
    url: 'espelho-magico/',
    image: 'assets/img/espelho-magico.webp'
  },
  {
    id: 'evolui',
    cat: 'novo',
    file: 'EVOLUI.EXE',
    title: 'Evoluí',
    blurb: 'Conte passarinhos, procure o tatu ou faça compras na quitanda. Explore a sala e o jardim ou abra as 24 brincadeiras do Atlas pelo menu de pausa.',
    tags: ['43 atividades', '3D', 'Toque ou mouse'],
    status: 'No ar',
    genre: 'Escola de descobertas',
    accent: '#ffb878',
    tilt: 0.7,
    url: 'evolui/',
    image: 'assets/img/evolui.webp'
  },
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
