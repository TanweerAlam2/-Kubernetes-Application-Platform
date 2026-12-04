#!/usr/bin/env bash
set -Eeuo pipefail
: "${DOCKERHUB_USER:?Set DOCKERHUB_USER, e.g. export DOCKERHUB_USER=myuser}"
TAG="${TAG:-1.0.0}"
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
docker build -t "$DOCKERHUB_USER/employee-frontend:$TAG" "$ROOT/frontend"
docker build -t "$DOCKERHUB_USER/employee-backend:$TAG" "$ROOT/backend"
echo "Built $DOCKERHUB_USER/employee-frontend:$TAG and $DOCKERHUB_USER/employee-backend:$TAG"
