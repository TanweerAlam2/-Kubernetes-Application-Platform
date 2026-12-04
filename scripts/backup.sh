#!/usr/bin/env bash
set -Eeuo pipefail
NS="${NAMESPACE:-employee-platform}"; POD="${POD:-$(kubectl get pod -n "$NS" -l app=employee-platform-postgres -o jsonpath='{.items[0].metadata.name}')}"
OUT="${1:-employee-platform-$(date +%Y%m%d-%H%M%S).sql}"
kubectl exec -n "$NS" "$POD" -- sh -c 'pg_dump -U "$POSTGRES_USER" "$POSTGRES_DB"' > "$OUT"
echo "Backup written to $OUT"
