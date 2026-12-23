# Project progress

## Done

- Created the `french-learning` project folder and a clean MERN-ready layout.
- Added Git-safe defaults for dependencies, local environment variables, and local data.
- Added a root npm workspace manifest for the future client, server, and shared learning logic.
- Scaffolded a React client with Vite.
- Added an Express API with a `GET /api/health` endpoint.
- Added root development scripts so the client and API start together.
- Installed the initial dependencies: React/Vite, Express, CORS, dotenv, Mongoose, nodemon, and concurrently.
- Implemented and tested France-French number generation for every number from 1 through 100.
- Implemented answer checking for digit and French-word answers.
- Implemented reusable, per-item/per-mode mastery scheduling.
- Migrated the client, server, shared logic, and tests from JavaScript to TypeScript.
- Added strict TypeScript checks for every workspace and a production client build check.

## In progress

- Milestone 1: a French numbers game (1–100) with per-mode mastery reviews.

## Next step

- Add MongoDB persistence for generic review records and a session selector that prioritizes due reviews, then introduces numbers 1–10 in small batches.

## Decisions made

- The repository root is `french-learning/`, inside the existing `French/` folder.
- The app is local-first, single-user, and will use React, Express, Node, and MongoDB.
- Shared logic will stay independent of UI and database code so it can be reused for phrases and verbs later.
- No API keys or environment files will be committed.
- French answers accept both traditional spellings (for example, `vingt et un`) and fully hyphenated spellings (`vingt-et-un`).
- A wrong answer resets the item/mode to 0% and is marked for a later retry in the current session. A correct answer advances through 25%, 50%, 75%, and 100% with waits of 1, 10, 30, and 180 days.
- TypeScript runs directly in development through `tsx`; all shared modules use explicit types for their public inputs and results.

## How to run

- From `french-learning/`, run `npm run dev`.
- Open `http://localhost:5173` for the React client.
- The API runs at `http://localhost:3001`; its health check is `http://localhost:3001/api/health`.
- Run `npm test` to execute the shared learning-logic tests.
- Run `npm run typecheck` to check all TypeScript workspaces, and `npm run build --workspace client` to make a production client build.
