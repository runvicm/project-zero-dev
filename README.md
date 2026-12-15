# Project Zero

**A gamified, anonymous social platform inspired by the early social web, rebuilt with a modern UI/UX.**

> Status: in active development (working title).

## Overview

Early social networks were fun: quirky, personal, and a little chaotic. Project Zero brings back that spirit with a clean, modern interface and adds game mechanics on top.

Users are **anonymous**. There are no real names, so people are known by what they do rather than who they are, and reputation is earned through activity.

### Planned features

- Anonymous identity (no real names, no personal info required)
- Posts and feed
- Gamification: XP, levels, and achievements
- Reputation earned through activity
- Notifications
- Moderation and anti-abuse tools
- Real-time updates (Laravel Reverb) and background jobs (Laravel queues)

### Screenshots

Coming soon as the UI takes shape.

## Tech Stack

| Layer          | Technology                                                    |
| -------------- | ------------------------------------------------------------- |
| Frontend       | React Router, Vite, TypeScript, Mantine                       |
| Frontend host  | Cloudflare Workers                                            |
| Backend        | Laravel (PHP 8.5, PHP-FPM)                                    |
| Backend host   | Raspberry Pi 5 + rootless Podman (Quadlet)                    |
| Database       | PostgreSQL                                                    |
| Object storage | SeaweedFS (S3-compatible)                                     |
| Web server     | Nginx (reverse proxy) + CF Tunnel                             |
| Cache / Queue  | Valkey (Redis-compatible)                                     |
| Dev tooling    | Docker Compose, VS Code Dev Containers, pnpm, Composer        |
| Planned        | Laravel Reverb (WebSockets), Laravel queues (background jobs) |

## Architecture

The local environment runs entirely in Docker, started through a VS Code Dev Container.

```mermaid
flowchart LR
    B[Browser] --> N[Nginx]
    N -->|app.zero.local| F[React Router<br/>Vite dev server]
    N -->|api.zero.local| P[PHP-FPM<br/>Laravel API]
    P --> PG[(PostgreSQL)]
    P --> V[(Valkey)]
    P --> SW[(SeaweedFS<br/>S3 / Filer)]
    R[RedisInsight] -.-> V
```

In production, the frontend is deployed to Cloudflare Workers and calls the Laravel API over HTTPS.

## Project Structure

```
project-zero/
├── .devcontainer/
│   └── devcontainer.json
├── backend/              # Laravel API (mounted at /var/www/api)
├── docker/
│   ├── docker-compose.yml
│   └── Dockerfile
├── frontend/             # React Router app (mounted at /var/www/frontend)
├── nginx/
│   └── conf.d/
│       └── zero.conf
├── postgres/             # PostgreSQL data
├── redisinsight/         # RedisInsight data
├── seaweedfs/            # SeaweedFS data
└── valkey/               # Valkey data
```

## Getting Started

### Requirements

- [Docker](https://www.docker.com/) (or Podman) with Compose
- [Visual Studio Code](https://code.visualstudio.com/)
- The [Dev Containers](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers) extension

### 1. Clone the repository

```bash
git clone git@github.com:runvicm/project-zero-dev.git project-zero
cd project-zero
```

### 2. Add local domains to your hosts file

Add this line to your hosts file:

```
127.0.0.1 app.zero.local api.zero.local
```

- **Linux / macOS:** `/etc/hosts`
- **Windows:** `C:\Windows\System32\drivers\etc\hosts`

### 3. Open in the Dev Container

Open the folder in VS Code, then run **Dev Containers: Rebuild and Reopen in Container**. The first build takes a few minutes.

### 4. Set up the backend

Inside the container terminal:

```bash
cd /var/www/api
composer install
cp .env.example .env
php artisan key:generate
```

*(Configure PostgreSQL, Valkey, and SeaweedFS credentials in `.env` — example config coming soon.)*

### 5. Set up the frontend

```bash
cd /var/www/frontend
pnpm install
pnpm dev
```

The frontend uses the Cloudflare Vite plugin, so in development your server code runs in the Workers runtime (`workerd`), close to production.

### Access

| Service      | URL                        |
| ------------ | -------------------------- |
| Frontend     | http://app.zero.local:8000 |
| API          | http://api.zero.local:8000 |
| RedisInsight | http://localhost:5540      |

To connect RedisInsight to Valkey, use host `valkey` and port `6379`.

## Useful Commands

```bash
# Backend
php artisan migrate
php artisan tinker
php artisan test

# Frontend
pnpm dev
pnpm cf-typegen     # Generate Cloudflare Workers types
pnpm build          # Build manually ("pnpm deploy" runs this automatically)

# Containers (run from the host)
docker compose -f docker/docker-compose.yml up -d
docker compose -f docker/docker-compose.yml down
docker compose -f docker/docker-compose.yml logs -f
```

## Deployment

The frontend deploys to Cloudflare Workers:

```bash
cd /var/www/frontend
CLOUDFLARE_API_TOKEN=YOUR_TOKEN pnpm deploy
```

Worker settings, bindings, and all public environment variables live in `frontend/wrangler.jsonc`. Backend deployment is planned.

## Roadmap

- [x] Containerized development environment (Docker + Dev Containers)
- [ ] Anonymous identity and session system
- [ ] Core feed and posting
- [ ] Gamification mechanics
- [ ] Design system and UI kit
- [ ] Real-time updates and background jobs
- [ ] Finalize project name
- [ ] MVP release