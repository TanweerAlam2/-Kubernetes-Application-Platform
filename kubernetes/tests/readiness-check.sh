#!/usr/bin/env bash
set -Eeuo pipefail
NS="${1:-employee-platform}"
kubectl wait --namespace "$NS" --for=condition=Ready pod --all --timeout=180s
kubectl get pods,svc,pvc -n "$NS"
