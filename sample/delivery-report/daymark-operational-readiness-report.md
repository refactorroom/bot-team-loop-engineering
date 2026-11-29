# Daymark operational readiness review

**Decision: HOLD release.** This is a read-only operational review of the current untracked working-tree sample. The available evidence supports a local development instance, but does not establish production readiness or recovery.

## Scope and revision

- Repository `HEAD`: `94716f3116f53a638c825a608cc172f34a30f839` (`2026-11-29`). Daymark source and requirements are untracked, so this commit does not identify the assessed source snapshot.
- Reviewed the Daymark README, setup/start wrapper, SQLite adapter and supplied requirements. No app requests, builds, tests, restarts, or data changes were made.

## Verified at inspection time

- One Daymark Next.js development server was running from `sample/products/todolist`, with command `next dev --hostname 127.0.0.1 -p 3003`. `lsof` showed it listening on `127.0.0.1:3003`.
- That process had `~/Library/Application Support/Daymark/todos.sqlite` open, along with SQLite WAL/SHM sidecar files. The database file was 4,096 bytes, owned by `refactorroom`, mode `0644`; its parent directory was mode `0700`.
- Source setup selects a per-user data directory, creates its parent, requires an absolute DB path outside the project, and binds Next to `127.0.0.1`. README identifies the sample as single-user, unauthenticated, and not hardened for network exposure.
- A separate process was listening on `*:3000`. It was not attributable to this Daymark process from collected evidence; do not assume it is Daymark.
- Runtime facts are a point-in-time snapshot. File-open evidence does not prove saved data is correct or survives restart.

## Operational gates

| Gate | Evidence and gap | State |
|---|---|---|
| Candidate identity | App source and requirements are untracked; no reproducible committed candidate. | Fail |
| Intended deployment boundary | Source and README describe a local, single-user app bound to loopback; no authentication or multi-user isolation. No production deployment model is defined. | Hold for product/deployment decision |
| Listener exposure | Daymark process observed on `127.0.0.1:3003`. Separate wildcard listener on port 3000 has unknown ownership. | Daymark pass at snapshot; host attribution gap |
| Database location and permissions | Expected per-user DB is open; parent directory is owner-only (`0700`), file mode is `0644`. No permission-denial behavior was tested. | Partial |
| Persistence and recovery | SQLite WAL files exist and process has the DB open. No reload, restart, backup, restore, corruption, or clean-shutdown recovery exercise was run. README says to back up only after clean stop. | Unverified |
| Startup and health | A development server is running. No production start, health check, monitoring, alert, or service supervision evidence was provided. | Unverified |
| Runtime compatibility | README requires Node 22.13+; package pins Next 16.4.6 and React 19.3.1. Actual runtime compatibility was not checked. | Unverified |
| Requirements and acceptance | Product requirements and SRS are drafts, with owner and acceptance decisions open. | Fail |

## Release recommendation and unblock actions

Keep this sample local and do not treat the current instance as a production service. Before reconsidering release:

1. Product owner approves a versioned scope, deployment boundary, data-handling expectations, operational owner, and acceptance criteria.
2. Implementation owner checks in the exact assessed source and requirements so the candidate is reproducible.
3. Release owner verifies the selected runtime and production startup; confirms listener exposure and ownership of the unrelated port-3000 process; defines health monitoring and service supervision.
4. Exercise persistence and recovery against a safe test database: create/read, clean stop and restart, backup/restore, and permission/error handling. Record results and verify data after each recovery step.
5. Set an explicit release decision only after these checks pass; no operational change or recovery test was performed in this review.

