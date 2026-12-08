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

## Créditos

Botões, abas, tooltip e aviso são componentes do [Sakuga VFX](https://github.com/finktheartist/sakuga-vfx),
de Justin Finkelman, sob licença MIT (ver `assets/vendor/sakuga-vfx/`).
