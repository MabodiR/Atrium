#!/bin/sh
set -eu

# Docker Desktop's credential helper may not be on the interactive shell PATH.
if [ -d /Applications/Docker.app/Contents/Resources/bin ]; then
  PATH="/Applications/Docker.app/Contents/Resources/bin:$PATH"
  export PATH
fi

PROJECT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
docker compose -f "$PROJECT_DIR/infra/compose.yaml" up -d --wait
# Send SQL over stdin; no host bind mount or Docker file-sharing change is needed.
docker compose -f "$PROJECT_DIR/infra/compose.yaml" exec -T db \
  psql -v ON_ERROR_STOP=1 -U connection_local -d connection_platform \
  < "$PROJECT_DIR/infra/init.sql"
