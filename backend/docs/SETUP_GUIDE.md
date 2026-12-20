# NEXVORA Backend Architecture & Setup Guide

## Stack
- **Framework:** NestJS 11 + TypeScript
- **ORM & Database:** Prisma 6 + PostgreSQL 16 (54 normalized tables)
- **Auth & RBAC:** JWT Access/Refresh Tokens + Argon2/bcrypt + 10 Roles + Granular Module.Action Permissions
- **Real-Time:** Socket.IO (`/realtime` namespace)
- **API Docs:** Swagger OpenAPI at `/api/docs`
- **Containerization:** `Dockerfile` + `docker-compose.yml` (PostgreSQL 16 + Redis 7)

## Quick Start
```bash
cd backend
cp .env.example .env
docker compose up -d
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed
npm run start:dev
```
- API Base URL: `http://localhost:4000/api/v1`
- Swagger UI: `http://localhost:4000/api/docs`
- Default Super Admin: `dr.arjun@nexvora.clinic` / `Nexvora@2026`
