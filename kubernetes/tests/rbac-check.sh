#!/usr/bin/env bash
set -Eeuo pipefail
NS="${1:-employee-platform}"
SA="$(kubectl get serviceaccount -n "$NS" -o jsonpath='{.items[0].metadata.name}')"
echo "ServiceAccount: $SA"
kubectl auth can-i --list --as="system:serviceaccount:${NS}:${SA}" -n "$NS" || true
echo "Expected: no Kubernetes API permissions are granted to the application service account."
