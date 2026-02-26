# Chat App

A Discord-style real-time chat application built as a full-stack TypeScript project.

## Tech Stack

- **Frontend:** React + Vite
- **Backend:** Fastify + Node.js
- **Database:** PostgreSQL + Drizzle ORM
- **Real-time:** WebSockets
- **Auth:** JWT + bcrypt
- **Infra:** Docker

## Project Structure

```
chat-app/
├── docker-compose.yml
├── pnpm-workspace.yaml
├── frontend/         # React + Vite
└── backend/          # Fastify + Node.js
```

## Getting Started

### Prerequisites
- Node.js
- pnpm
- Docker

### Running Locally

**1. Start the database**
```bash
docker compose up db
```

**2. Start the backend**
```bash
cd backend && pnpm dev
```

**3. Start the frontend**
```bash
cd frontend && pnpm dev
```

| Service  | URL                       |
|----------|---------------------------|
| Frontend | http://localhost:5173     |
| Backend  | http://localhost:8080     |
| Postgres | localhost:5432            |

## Features (planned)
- Servers and channels
- Direct messages
- Real-time messaging via WebSockets
- Emoji reactions and reply threading
- Username/password authentication