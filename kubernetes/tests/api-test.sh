#!/usr/bin/env bash
set -Eeuo pipefail
BASE_URL="${1:-http://localhost:30080}"
curl --fail --silent --show-error "$BASE_URL/api/health" || { echo "API health route is not reachable through frontend proxy"; exit 1; }
