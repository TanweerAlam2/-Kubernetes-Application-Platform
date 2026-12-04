#!/usr/bin/env bash
set -Eeuo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
NS="${NAMESPACE:-employee-platform}"
helm upgrade --install employee-platform "$ROOT/helm/app-platform" --namespace "$NS" --create-namespace -f "$ROOT/helm/app-platform/values-dev.yaml" "$@"
