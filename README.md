# Tokens API (Next.js + Prisma + SQLite)

Minimal Fullstack TypeScript project that implements a typed API for creating and listing access tokens.

## Features
- Next.js App Router (API routes)
- Prisma ORM with SQLite (file-based persistence)
- TypeScript types & validation
- Endpoints:
  - `POST /api/tokens` — create token
  - `GET  /api/tokens?userId=...` — list non-expired tokens for a user

## Setup

1. Install dependencies
```bash
npm install
```

2. Generate Prisma client
```bash
npx prisma generate
```

3. Create initial migration and SQLite DB
```bash
npx prisma migrate dev --name init
```

4. Run dev server
```bash
npm run dev
```

The API will be available at `http://localhost:3000/api/tokens`.

## Example requests

Create a token:
```bash
curl -X POST http://localhost:3000/api/tokens \
  -H "Content-Type: application/json" \
  -d '{"userId":"123","scopes":["read","write"],"expiresInMinutes":60}'
```

List active tokens:
```bash
curl "http://localhost:3000/api/tokens?userId=123"
```

## Notes

- Tokens scopes are stored as CSV in the DB for simplicity and converted to arrays in the API responses.
- For production usage replace SQLite with PostgreSQL and adjust prisma datasource.
