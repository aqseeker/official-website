#!/bin/sh
set -eu

root=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)

exec docker run --rm \
  --user "$(id -u):$(id -g)" \
  --volume "$root:/project" \
  --workdir /project \
  --env HUGO_CACHEDIR=/tmp/hugo-cache \
  --publish 127.0.0.1:1313:1313 \
  --entrypoint hugo \
  ghcr.io/gohugoio/hugo:v0.171.0 \
  server --gc --bind 0.0.0.0 --baseURL http://localhost:1313/ "$@"
