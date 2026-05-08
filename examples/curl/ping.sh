#!/usr/bin/env bash
set -euo pipefail

: "${PERSPICIUM_API_KEY:?Set PERSPICIUM_API_KEY first}"

curl "https://perspicium.com/api/v0/ping" \
  -H "Authorization: ApiKey ${PERSPICIUM_API_KEY}"

