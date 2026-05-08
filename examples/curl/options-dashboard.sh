#!/usr/bin/env bash
set -euo pipefail

: "${PERSPICIUM_API_KEY:?Set PERSPICIUM_API_KEY first}"

TICKER="${1:-SPY}"
BASE_URL="https://perspicium.com/api/v0"
AUTH_HEADER="Authorization: ApiKey ${PERSPICIUM_API_KEY}"

curl "${BASE_URL}/options/expected-move?ticker=${TICKER}&range_pct=1.0" -H "${AUTH_HEADER}"
curl "${BASE_URL}/options/iv?ticker=${TICKER}&range_pct=0.15" -H "${AUTH_HEADER}"
curl "${BASE_URL}/options/open-interest?ticker=${TICKER}&basis=open_interest&range_pct=0.25" -H "${AUTH_HEADER}"
curl "${BASE_URL}/greeks/gex?ticker=${TICKER}&basis=open_interest&range_pct=1.0" -H "${AUTH_HEADER}"

