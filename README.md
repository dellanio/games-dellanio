# Games Dellanio

Vitrine dos jogos do Dellanio: uma parede de lanchonete arcade com mural de ícones de games
em três camadas de parallax, letreiro neon e janelas com os jogos.

No ar em https://games.dellanio.com

## Rodar localmente

Site estático, sem build. Na pasta do projeto:

```sh
python -m http.server 5317
```

e abra http://localhost:5317.

## Onde mexer

- `assets/js/games.js`: os jogos da vitrine (título, texto, status, link, captura de tela, aba do filtro).
- `assets/js/covers.js`: as capas desenhadas em SVG, usadas enquanto um jogo não tem captura de tela.
- `assets/js/icons.js`: os ícones da parede, desenhados para este site.
- `assets/js/main.js`: montagem da parede, parallax, vitrine, filtro e avisos.
- `assets/css/style.css`: o visual.

## Jogos publicados

- **AI-BOMB**: site próprio, https://aibomb.dellanio.com.
- **Dominó 3D**: a cópia que o dellanio.com já hospeda para o fliperama do boteco
  (https://dellanio.com/arcade/dellgames/domino-3d/). Para atualizar, veja `scripts/import-domino.mjs` naquele projeto.
- **RedWater**: hospedado aqui, em `redwater/` (https://games.dellanio.com/redwater/). Para atualizar, gere o
  build no projeto do jogo (`npm run build:site`), rode `.scripts/importar-redwater.sh` e publique. Abre em WebGL; `?webgpu` liga o WebGPU.
- **Last Chance: Earth**: hospedado aqui, em `last-chance-earth/` (https://games.dellanio.com/last-chance-earth/).
  Para atualizar, rode `node build.mjs` no projeto `last-chance-earth` e copie `dist/` para `last-chance-earth/`.
  Os efeitos sonoros usam o plano gratuito da ElevenLabs (uso não comercial com atribuição).
- **Terra Brasilis**: hospedado aqui, em `terra-brasilis/` (https://games.dellanio.com/terra-brasilis/). Para atualizar,
  rode `npm run build` no projeto `game-tribes-brazil` e depois `.scripts/importar-terra-brasilis.sh`.
  A capa foi gerada no Codex a partir de capturas do jogo.
- [**Espelho Mágico**](https://games.dellanio.com/espelho-magico/) reúne 14 brincadeiras para jogar com um adulto
  por perto. São sete em **Clássicos**, cinco em **Natureza** e duas em **Minha Casa Encantada**.
  O vídeo não sai do navegador. Também é possível [jogar com mouse ou toque](https://games.dellanio.com/espelho-magico/?simulado).
  Para atualizar `espelho-magico/`, rode `npm ci` no projeto `game-espelho-magico` e depois `.scripts/importar-espelho-magico.sh` na raiz deste site.
- [**Evoluí**](https://games.dellanio.com/evolui/) tem oito estações na sala 3D e 35 cartões no Jardim da Ciranda, distribuídos em seis estantes.
  Abra a porta verde para ir ao jardim ou escolha uma das 43 atividades na lista. O [Atlas](https://games.dellanio.com/evolui/#atlas) reúne 20 jogos e quatro variações. A prancha Minha Voz tem controle de fala próprio.

## Créditos

Botões, abas, tooltip e aviso são componentes do [Sakuga VFX](https://github.com/finktheartist/sakuga-vfx),
de Justin Finkelman, sob licença MIT (ver `assets/vendor/sakuga-vfx/`).
