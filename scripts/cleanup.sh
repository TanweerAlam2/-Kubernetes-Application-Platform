#!/usr/bin/env bash
set -Eeuo pipefail
NS="${NAMESPACE:-employee-platform}"; RELEASE="${RELEASE:-employee-platform}"
helm uninstall "$RELEASE" -n "$NS" || true
# PVC is retained only if the storage class/reclaim policy supports it; inspect before deleting.
echo "Release removed. Inspect PVC/PV and backups before deleting persistent data."
