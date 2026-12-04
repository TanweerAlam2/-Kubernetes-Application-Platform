# Kubernetes Employee Management Platform

A learning/portfolio project: vanilla JavaScript frontend, Express REST API, PostgreSQL, Docker, Kubernetes, Helm and GitHub Actions.

## Architecture

Browser → Nginx frontend → `/api` reverse proxy → Express backend → PostgreSQL. The frontend and backend are separate containers. Kubernetes Services provide internal discovery; Helm packages the manifests.

## Prerequisites

- Node.js 20+ and npm
- Docker / Docker Compose (optional for local container testing)
- kubectl, Helm 3 and a Kubernetes cluster (Minikube is suitable)
- A PostgreSQL database

## Run locally

1. Create a database and apply schema:

   ```bash
   createdb employee_platform
   psql -d employee_platform -f database/schema.sql
   ```
2. Configure the backend:

   ```bash
   cd backend
   cp .env.example .env
   npm install
   npm run dev
   ```
3. In another terminal, serve the frontend (Nginx is used in Docker/Kubernetes):

   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Open http://localhost:5173. The Vite development proxy forwards `/api` to `http://localhost:5000`.
4. Register a user from the login panel, then sign in. The first account is not automatically an administrator; the sample app uses authenticated users for employee CRUD.

## Docker

Build images from the repository root:

```bash
docker build -t YOUR_DOCKERHUB_USER/employee-frontend:1.0.0 ./frontend
docker build -t YOUR_DOCKERHUB_USER/employee-backend:1.0.0 ./backend
```

For a local end-to-end container environment, create a `.env` file from `backend/.env.example`, then use the Kubernetes/Helm deployment or run PostgreSQL separately. Never commit real credentials.

## Kubernetes / Helm

Update image repositories and tags in `helm/app-platform/values.yaml` (or pass `--set`). Create a namespace and secret values, then install:

```bash
kubectl apply -f kubernetes/security/namespace.yaml
helm upgrade --install employee-platform ./helm/app-platform \
  --namespace employee-platform --create-namespace \
  --set frontend.image.repository=YOUR_DOCKERHUB_USER/employee-frontend \
  --set backend.image.repository=YOUR_DOCKERHUB_USER/employee-backend \
  --set postgres.auth.password='CHANGE_ME' \
  --set jwtSecret='REPLACE_WITH_LONG_RANDOM_SECRET'
```

For Minikube, enable an ingress controller if using Ingress, or use the frontend NodePort service for a simple lab. Check `helm status`, `kubectl get pods,svc,pvc` and run scripts under `kubernetes/tests/`.

## API

- `GET /api/health` – liveness/readiness-friendly health response
- `POST /api/auth/register` – create a user (`name`, `email`, `password`)
- `POST /api/auth/login` – return a JWT (`email`, `password`)
- `GET /api/employees` – list employees (JWT required)
- `GET /api/employees/:id` – get one employee
- `POST /api/employees` – create employee (`name`, `email`, `department`, `job_title`)
- `PUT /api/employees/:id` – update employee
- `DELETE /api/employees/:id` – delete employee

Send `Authorization: Bearer <token>` for employee endpoints.

## Security and production notes

- Set a unique, high-entropy `JWT_SECRET`; use a secret manager in production.
- The sample registration endpoint is open for demonstration. Add email verification, rate limiting policy, password policy, audit logging and role-based authorization before production use.
- Do not expose PostgreSQL outside the cluster. Restrict ingress and egress with policies supported by your CNI.
- The chart disables service-account token automounting because these app containers do not call the Kubernetes API. RBAC templates are intentionally minimal and optional; they grant no permissions.
- The chart's PostgreSQL Deployment and local PVC are for a single-node lab only. Production databases need HA, durable storage, encryption, backup/restore drills and preferably a managed PostgreSQL service.
- Helm rollback changes Kubernetes release resources; it does not roll back database data or schema migrations.
- Replace the example images, credentials, domain, storage class and resource sizing for your environment.

## Tests

```bash
cd backend && npm install && npm test
cd ../frontend && npm install && npm test
```

## Portfolio evidence

Capture your own screenshots after running the project: frontend, employee list, API response, Docker images, pods, PVC, Helm release and rollback. The `screenshots/` directory contains a `.gitkeep`; do not present placeholder images as execution evidence.
