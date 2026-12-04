#!/usr/bin/env bash
set -Eeuo pipefail
NS="${1:-employee-platform}"
for deployment in $(kubectl get deploy -n "$NS" -o name); do kubectl rollout status "$deployment" -n "$NS" --timeout=180s; done
