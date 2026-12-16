#!/usr/bin/env bash
# Traz o build do RedWater (um único index.html, com tudo embutido) para redwater/.
# O jogo é publicado em https://games.dellanio.com/redwater/ pelo scripts/deploy.sh.
#
# Uso: scripts/importar-redwater.sh [pasta do projeto]   (padrão: D:/projetos-pessoal/game-ten-minutes/v3)
# Antes, gere o build lá com: npm run build
#
# A cópia publicada abre em WebGL 2 (parâmetro ?webgl do próprio jogo): em WebGPU o driver de vídeo
# caiu nos testes de 2026-12-16. Para experimentar WebGPU, abra /redwater/?webgpu
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
ORIGEM="${1:-D:/projetos-pessoal/game-ten-minutes/v3}/dist/index.html"
mkdir -p redwater
node - "$ORIGEM" <<'JS'
const { readFileSync, writeFileSync } = require('node:fs');
const html = readFileSync(process.argv[2], 'utf8').replace(/\r\n/g, '\n');
const marca = '<meta charset="utf-8">';
if (html.split(marca).length !== 2) throw new Error('index.html do RedWater mudou: confira onde inserir o ajuste de WebGL');
const ajuste = "<script>(function(){var u=new URL(location.href),p=u.searchParams;if(!p.has('webgl')&&!p.has('webgpu')){p.set('webgl','');history.replaceState(null,'',u)}})()</script>";
writeFileSync('redwater/index.html', html.replace(marca, () => marca + ajuste));
JS
echo "redwater/index.html atualizado"
