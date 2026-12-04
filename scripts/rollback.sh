#!/usr/bin/env bash
set -Eeuo pipefail
NS="${NAMESPACE:-employee-platform}"; RELEASE="${RELEASE:-employee-platform}"
helm history "$RELEASE" -n "$NS"
helm rollback "$RELEASE" "${REVISION:-0}" -n "$NS" --wait
