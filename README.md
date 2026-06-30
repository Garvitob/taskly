# Taskly

Task and project management app built with Next.js 14, TypeScript, Prisma, and NextAuth.

## Stack
- Next.js 14 App Router + TypeScript strict
- Tailwind CSS v3
- Prisma + SQLite
- NextAuth.js (credentials)
- Zustand (client state)
- Zod (validation)

## Architecturefdgszdg
Feature-based structure under src/. API routes handle server logic. Zustand manages client state. Zod validates all inputs. Prisma singleton prevents connection issues in dev.

## Features
- Email/password auth (register, login, protected routes)
- Project management (create, list, view)
- Task management (create, edit, delete, priority, status)
- Kanban board (TODO → IN_PROGRESS → DONE)

## Getting Started
```bash
npm install
npx prisma generate
npx prisma db push
npm run dev
```

## Structure
- src/app/ — pages and API routes
- src/components/ — React components
- src/lib/ — prisma, auth, validation, utils
- src/store/ — Zustand state
- src/types/ — shared TypeScript types
- prisma/ — database schema

## Conventions
- All API inputs validated with Zod
- Prisma singleton in lib/prisma.ts
- REST API: GET list, POST create, PUT update, DELETE
- Components use typed props, no any
