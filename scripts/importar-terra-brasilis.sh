#!/usr/bin/env bash
# Traz o build do Terra Brasilis para terra-brasilis/.
# O jogo é publicado em https://games.dellanio.com/terra-brasilis/ pelo scripts/deploy.sh.
#
# Uso: scripts/importar-terra-brasilis.sh [pasta do projeto]   (padrão: D:/projetos-pessoal/game-tribes-brazil)
# Antes, gere o build lá com: npm run build
#
# Ajustes na cópia, porque aqui o jogo fica numa subpasta de um domínio dividido com outros jogos:
# - o service worker apagava todos os caches do domínio; passa a apagar só as versões antigas do próprio cache;
# - os retratos dos heróis eram pedidos em /assets/heroes/ (raiz do domínio); passam a ser relativos à pasta do jogo.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
ORIGEM="${1:-D:/projetos-pessoal/game-tribes-brazil}/dist"
[ -f "$ORIGEM/index.html" ] || { echo "Build não encontrado em $ORIGEM" >&2; exit 1; }
rm -rf terra-brasilis
cp -r "$ORIGEM" terra-brasilis
node - <<'JS'
const { readFileSync, writeFileSync, readdirSync } = require('node:fs');
const sw = readFileSync('terra-brasilis/sw.js', 'utf8').replace(/\r\n/g, '\n');
const antes = 'keys.filter(k => k !== CACHE_NAME)';
if (sw.split(antes).length !== 2) throw new Error('sw.js do Terra Brasilis mudou: confira a limpeza de caches');
writeFileSync('terra-brasilis/sw.js', sw.replace(antes, "keys.filter(k => k.startsWith('terra-brasilis-') && k !== CACHE_NAME)"));
let trocas = 0;
for (const f of readdirSync('terra-brasilis/assets').filter((n) => n.endsWith('.js'))) {
  const caminho = `terra-brasilis/assets/${f}`;
  const js = readFileSync(caminho, 'utf8').replace(/(["'`])\/assets\/heroes\//g, (_, aspas) => (trocas++, `${aspas}./assets/heroes/`));
  writeFileSync(caminho, js);
}
console.log(`retratos com caminho relativo: ${trocas}`);
JS
echo "terra-brasilis/ atualizado"
