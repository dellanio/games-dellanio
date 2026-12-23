#!/usr/bin/env bash
# Publica o Games Dellanio em https://games.dellanio.com (servidor OCI dellanio-host).
#
# Cada envio vira uma pasta em releases/ e o link "current" passa a apontar para ela;
# o nginx serve /usr/share/nginx/html/games/current. Ficam a versão no ar e as 2 anteriores.
#
# Uso:
#   scripts/deploy.sh             publica o commit atual (o repositório precisa estar sem mudanças pendentes)
#   scripts/deploy.sh --rollback  volta para a versão anterior
#
# Variáveis opcionais: GAMES_DEPLOY_HOST (padrão ubuntu@100.83.239.113) e GAMES_DEPLOY_KEY (padrão ~/.ssh/oci_dellanio).
set -euo pipefail

HOST="${GAMES_DEPLOY_HOST:-ubuntu@100.83.239.113}"
KEY="${GAMES_DEPLOY_KEY:-$HOME/.ssh/oci_dellanio}"
BASE=/var/www/dellanio.com/games
KEEP=3
SSH=(ssh -i "$KEY" -o BatchMode=yes "$HOST")

if [ "${1:-}" = "--rollback" ]; then
  "${SSH[@]}" "set -e
    cd $BASE
    atual=\$(readlink current); atual=\${atual#releases/}
    anterior=\$(ls -1 releases | sort | grep -B1 -x \"\$atual\" | head -1)
    [ \"\$anterior\" != \"\$atual\" ] || { echo 'Não há versão anterior.' >&2; exit 1; }
    ln -sfn releases/\$anterior current.tmp && mv -Tf current.tmp current
    echo \"No ar: \$anterior\""
  exit 0
fi

cd "$(git rev-parse --show-toplevel)"
if [ -n "$(git status --porcelain)" ]; then
  echo "Há mudanças sem commit. Faça o commit antes de publicar." >&2
  exit 1
fi
SHA=$(git rev-parse --short HEAD)
REL="$(date -u +%Y%m%d-%H%M%S)-$SHA"

# Vai para o servidor só o que o site usa (sem .claude, README ou scripts).
git archive --format=tar HEAD index.html assets redwater last-chance-earth terra-brasilis | "${SSH[@]}" "set -e
  mkdir -p $BASE/releases/$REL
  tar -x -C $BASE/releases/$REL
  cd $BASE/releases/$REL
  # Marca CSS e JS com o commit, para o navegador não ficar com a versão velha
  sed -i -E 's#(assets/[^\"]+\.(css|js))\"#\1?v=$SHA\"#g' index.html
  cd $BASE
  ln -sfn releases/$REL current.tmp && mv -Tf current.tmp current
  no_ar=\$(readlink current)
  ls -1 releases | sort | head -n -$KEEP | while read -r r; do
    [ \"releases/\$r\" = \"\$no_ar\" ] || rm -rf \"releases/\$r\"
  done
  echo \"No ar: $REL\""
