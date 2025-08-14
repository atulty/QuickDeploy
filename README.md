# QuickDeploy

Full-stack demo: React (Vite) + Spring Boot, containerized with Docker, deployed to Kubernetes (minikube),
observability via Prometheus + Grafana, CI via GitHub Actions → GHCR.

## Local dev
### Backend
cd backend
mvn spring-boot:run   # REST @ http://localhost:8080

### Frontend (expects VITE_API_BASE=http://localhost:8080)
cd frontend
echo "VITE_API_BASE=http://localhost:8080" > .env
npm i && npm run dev   # http://localhost:5173

## Container builds
docker build -t quickdeploy-backend:local ./backend
docker run -p 8080:8080 quickdeploy-backend:local

docker build -t quickdeploy-frontend:local ./frontend
docker run -p 8080:80 quickdeploy-frontend:local   # change port if 8080 busy

## Kubernetes (minikube)
minikube start
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/backend-deploy.yaml -f k8s/backend-svc.yaml
kubectl apply -f k8s/frontend-deploy.yaml -f k8s/frontend-svc.yaml
kubectl apply -f k8s/prometheus-configmap.yaml -f k8s/prometheus-deploy.yaml -f k8s/prometheus-svc.yaml
kubectl apply -f k8s/grafana-deploy.yaml -f k8s/grafana-svc.yaml

# open services
minikube service -n quickdeploy frontend --url
minikube service -n quickdeploy prometheus --url
minikube service -n quickdeploy grafana --url  # default user/pass: admin / admin

## GitHub Actions → GHCR
# 1) Push repo with the workflow. 2) Set default branch to main.
# GHCR uses the repo's GITHUB_TOKEN with packages:write to push images.
# Update k8s images to ghcr.io/YOUR_GH_USERNAME/...

# Notes
# - Replace YOUR_GH_USERNAME in K8s manifests and GitHub Actions workflow.
# - For Vite, VITE_API_BASE is resolved at build time. If you need runtime config,
#   consider a small env-injection script served by Nginx.