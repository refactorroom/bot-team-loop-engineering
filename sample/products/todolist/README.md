# Daymark - LEAD todo list sample

A small full-stack Next.js demo for planning daily tasks, setting priorities, marking work complete, and reviewing progress. It uses a local SQLite database and runs on loopback only. It is a single-user learning sample; it has no login or multi-user isolation.

The pilot hypothesis is that people who struggle to choose what to prioritize and do today will benefit from a simple way to capture tasks, set a priority, plan a day, mark work done, and review progress. This is an unvalidated hypothesis, not a measured product outcome. DenZo proposed comparing a participant's usual planning workflow with an equivalent prototype session, measuring unassisted priority selection, task completion/state accuracy, decision time, and prompts or errors. Recruiting, participant access, baseline, and decision rule still need human-owner approval.

## Requirements

- Node.js 22.13 or newer (the built-in `node:sqlite` API is used)
- npm 10 or newer
- A writable user data directory for the SQLite database

## Run locally

```sh
cd sample/products/todolist
npm ci
npm run dev
```

Open <http://127.0.0.1:3000>. The dev and start commands choose a persistent per-user data path and create its parent directory. On macOS the default is `~/Library/Application Support/Daymark/todos.sqlite`; on Windows it is under `%APPDATA%/Daymark`; on Linux it uses `$XDG_DATA_HOME/daymark` or `~/.local/share/daymark`. The schema is created on first request. To override the path, set `TODO_DB_PATH` to an absolute file path outside the repository. Back up the database only after stopping the app cleanly.

For a browser-only demo, open <http://127.0.0.1:3000/demo>. Its tasks are stored in that browser's `localStorage`, separate from the SQLite-backed main page. Browser-local demo data does not sync to another browser or device and can be cleared with the browser's site data.

## Production build

```sh
npm ci
npm run typecheck
npm run build
npm run start
```

The development and production scripts bind to `127.0.0.1`. This demo is not hardened for network exposure. Do not expose it publicly or store sensitive task data.

## Behavior

- Add tasks with a 1–120 Unicode code point title, priority, and planned day.
- See today's open work separately from other open work; higher priority tasks sort first.
- Mark tasks complete, reopen them, or permanently delete them after inline confirmation.
- Review today's completed count and progress bar, with completed tasks retained in the list.
- Use the visible priority order as a quick cue for where to start; the app does not automatically assign priorities.
- The “completed today” count uses Asia/Bangkok local calendar time; task dates are stored as `YYYY-MM-DD` values.
- Persist changes across page reloads and app restarts using the same SQLite file.
- Use the `/demo` route to try the same basic task flow with browser `localStorage` instead of SQLite.
- Share reusable interface primitives (`Button`, `PriorityBadge`, `SectionHeading`, `EmptyState`, and `Card`) from `app/components/ui.tsx` across the main app and demo.

## LEAD status

This example reflects the stated problem of choosing today's priorities and tracking task completion. Priority ordering is a visible, user-selected label, not an automated recommendation. No customer validation has been run. The product hypothesis, participant access, and success decision rule remain discovery inputs for a human owner. This app is an illustrative sample, not an approved release candidate.
