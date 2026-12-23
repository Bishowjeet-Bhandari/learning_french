# Project progress

## Done

- Created the `french-learning` project folder and a clean MERN-ready layout.
- Added Git-safe defaults for dependencies, local environment variables, and local data.
- Added a root npm workspace manifest for the future client, server, and shared learning logic.

## In progress

- Milestone 1: a French numbers game (1–100) with per-mode mastery reviews.

## Next step

- Scaffold the React client and Express server, then add the tested shared number and review-logic modules.

## Decisions made

- The repository root is `french-learning/`, inside the existing `French/` folder.
- The app is local-first, single-user, and will use React, Express, Node, and MongoDB.
- Shared logic will stay independent of UI and database code so it can be reused for phrases and verbs later.
- No API keys or environment files will be committed.

## How to run

- The runnable app has not been scaffolded yet. A working development command will be recorded here after the next setup step.
