#!/usr/bin/env bash
set -Eeuo pipefail
NS="${NAMESPACE:-employee-platform}"; RELEASE="${RELEASE:-employee-platform}"; TAG="${TAG:?Set TAG to the image tag}"
helm upgrade "$RELEASE" "$(dirname "$0")/../helm/app-platform" -n "$NS" --reuse-values --set frontend.image.tag="$TAG" --set backend.image.tag="$TAG" "$@"
kubectl rollout status deployment/"$RELEASE"-frontend -n "$NS" --timeout=180s
kubectl rollout status deployment/"$RELEASE"-backend -n "$NS" --timeout=180s
