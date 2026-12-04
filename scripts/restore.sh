#!/usr/bin/env bash
set -Eeuo pipefail
: "${1:?Usage: scripts/restore.sh backup.sql}"
NS="${NAMESPACE:-employee-platform}"; POD="${POD:-$(kubectl get pod -n "$NS" -l app=employee-platform-postgres -o jsonpath='{.items[0].metadata.name}')}"
cat "$1" | kubectl exec -i -n "$NS" "$POD" -- sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" "$POSTGRES_DB"'
echo "Restore completed from $1"
