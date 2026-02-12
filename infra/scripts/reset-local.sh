#!/usr/bin/env sh

set -eu

docker compose -f docker-compose.local.yml down -v
docker compose -f docker-compose.local.yml up -d
