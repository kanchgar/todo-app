# Todo App — Learning Stack (React + Express + Postgres)

## Prerequisites
- Node.js installed
- Docker Desktop running (you already have this from the ReportPortal setup)

## 1. Start Postgres
```
docker-compose up -d
```
This starts a Postgres container and auto-creates the `tasks` table from `backend/db/init.sql`.

## 2. Start the backend
```
cd backend
cp .env.example .env
npm install
npm run dev
```
Runs on http://localhost:4000. Check it's alive: `curl http://localhost:4000/health`

## 3. Start the frontend
```
cd frontend
npm install
npm run dev
```
Runs on http://localhost:5173. The dev server proxies `/api/*` calls to the backend on port 4000.

## 4. Try it out
Open http://localhost:5173, add a task, check the box, delete it.

## Notes for later Playwright testing
Every interactive element already has a `data-testid` attribute (e.g. `add-task-button`,
`task-checkbox-{id}`, `task-delete-{id}`) — these are stable, semantic selectors Playwright
tests should target instead of CSS classes or text content.
