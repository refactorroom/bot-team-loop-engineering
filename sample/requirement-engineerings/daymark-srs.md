# Daymark Software Requirements Specification

**Status:** Draft proposal · **Revision:** 0.1 · **Date:** 2026-11-29 · **Related:** [Product Requirements](daymark-product-requirements.md)

## 1. Purpose and system boundary

Specify the behavior of the Daymark todo sample: a single-user daily planner with user-selected priority, task completion, and progress review. The primary route is a local Next.js application backed by SQLite. A separate `/demo` route stores demo tasks in browser `localStorage`. Shared UI primitives are implemented in `app/components/ui.tsx`; their final inventory and accessibility contract remain subject to product/design review.

The application is not specified for accounts, multiple users, network deployment, cloud synchronization, or automatic prioritization. The localStorage mode is browser-profile-local and must not be represented as backup or sync.

## 2. Terms

- **Task:** A record with title, priority, planned date, completion state, and timestamps.
- **Planned today:** An open task whose planned date matches the product's configured local “today”.
- **Completed today:** A task whose completion timestamp falls on that local calendar date.
- **SQLite mode:** Existing server-side database mode.
- **Browser mode:** Proposed demo mode persisting records in the current browser's localStorage.
- **Reusable component:** A presentational/interaction unit with a defined input and event contract that does not directly own persistence.

## 3. Proposed data model

| Field | Type | Requirement |
|---|---|---|
| id | Stable identifier | Unique within the selected storage mode. |
| title | String | Trimmed; 1–120 Unicode code points. |
| priority | Enum | `high`, `medium`, or `low`; explicitly selected or defaulted to medium. |
| dueDate | Date string | Valid `YYYY-MM-DD` planned date. |
| completed | Boolean | Defaults false. |
| completedAt | Timestamp or null | Set when marked complete; cleared when reopened. |
| createdAt | Timestamp | Set at creation. |

The exact timestamp timezone/serialization, identifier format in browser mode, and any migration from existing SQLite schemas require implementation-owner confirmation. Existing code uses SQLite integer IDs and UTC timestamps, with Bangkok-local day calculations in the page.

## 4. Functional requirements

| ID | Requirement | Verification condition |
|---|---|---|
| FR-1 | Create a task with title, priority, and planned date. | Valid input produces one visible open task with matching fields. |
| FR-2 | Validate task input on the authoritative write path. | Blank/whitespace title, title over 120 code points, invalid priority, or invalid date creates no record and yields an understandable error. |
| FR-3 | List tasks in meaningful groups: today's open, other open, and completed. | Each section is labeled; task appears in exactly the applicable section after refresh. |
| FR-4 | Sort open tasks by planned date, then priority (high before medium before low), then stable recent ordering. | Equal-date tasks follow the documented sort; ties resolve deterministically. Product owner may revise this proposal. |
| FR-5 | Mark a task complete and reopen it. | Only the selected task changes; completion timestamp is set/cleared consistently. |
| FR-6 | Delete after an explicit inline confirmation. | Confirm removes the selected task; cancel preserves it. This is permanent in the selected local store. |
| FR-7 | Show today's task count, completed-today count, and progress. | Values are derived from persisted state and documented definitions; zero denominator displays 0% without error. Denominator semantics remain an open product decision. |
| FR-8 | Suggest a starting task only from the user's own choices. | If shown, choose the highest user-assigned priority among today's open tasks and label the rationale; no opaque inference. |
| FR-9 | Persist and reload in SQLite mode. | Same database preserves tasks across reload and application restart. |
| FR-10 | Persist in browser mode using localStorage. | Same browser profile preserves create/update/delete state across reload; storage failure gives a clear recoverable error. |
| FR-11 | Make storage mode explicit and prevent silent cross-store behavior. | UI identifies active mode; mode switching never silently overwrites, merges, or implies sync. Migration/import/export is excluded pending a decision. |
| FR-12 | Reuse agreed task form, priority control, task row/actions, and progress summary components. | Components expose documented props/events and can render with either mode's data flow; persistence stays outside presentation components. Exact component inventory is proposed. |

## 5. Interface and accessibility requirements

- Provide labeled title, priority, and planned-date inputs; associate validation errors with the relevant control.
- Provide descriptive action names that identify the task; communicate pending, success, and failure states to assistive technology.
- Support keyboard operation and visible focus; preserve entered text after failed saves.
- Keep deletion confirmation understandable and keyboard reachable. Focus behavior after confirmation must be specified by the design owner.
- Do not rely on color alone for priority or completion status.
- Meet the product's agreed accessibility target; exact conformance level and test method are open questions.

## 6. Storage and architecture constraints

1. Keep SQLite access server-side; never expose database credentials or direct database access to browser code.
2. Keep localStorage access in browser-only code. Define a storage interface (proposed operations: list, create, set-completed, delete) so UI components do not depend on backend details.
3. Treat SQLite and localStorage as separate stores. A single active mode per run is proposed. Define initialization, mode selection, and data-loss messaging before implementation.
4. Handle unavailable/quota-exceeded localStorage without claiming a write succeeded. Reconcile uncertain writes by reading authoritative state before retrying.
5. Continue to bind the local demo to loopback and keep the SQLite file outside the checkout, consistent with the current project README. Public exposure is out of scope.
6. Reusable component API, module/package location, and whether both storage modes share all UI are design decisions still open.

## 7. Quality requirements

- **Reliability:** A failed create/update/delete must not be presented as successful; state should be recoverable by reloading from the active store.
- **Data integrity:** Validate on the write boundary; use stable IDs; avoid duplicate creation from repeated activation where practical.
- **Privacy:** Store only task data needed for this sample. Browser-mode users must be told that data stays in that browser profile and can be removed by clearing site data.
- **Usability:** A new user should be able to enter a task, choose its priority/date, mark it done, and interpret progress without a facilitator; validate this with the proposed study.
- **Compatibility:** Supported browsers and minimum versions are not yet specified. localStorage mode requires a browser with localStorage enabled.
- **Maintainability:** Reusable components have documented inputs/events, and storage operations are testable independently from presentation.

## 8. Acceptance checks proposed

1. Fresh store shows a useful empty state.
2. Valid task create persists and displays title, priority, and date.
3. Invalid input produces no record and gives an associated error.
4. Today's and non-today tasks are separated; priority ordering is stable.
5. Complete/reopen updates only the selected task and completion timestamp.
6. Delete confirmation cancel preserves the record; confirm removes it.
7. Progress values match documented date and denominator rules, including empty and midnight-boundary cases.
8. SQLite mode survives reload and process restart using the same database.
9. Browser mode survives reload in the same browser profile; storage errors are visible and do not claim success.
10. Switching storage mode does not silently merge, erase, or misrepresent data.
11. Keyboard and assistive-technology checks cover input, validation, task actions, progress announcements, and deletion.
12. Shared components are exercised with both storage adapters or with a clear rationale for any mode-specific UI.

## 9. Open decisions and traceability

- Resolve the product questions in the related Product Requirements document, especially storage-mode selection/migration, progress denominator/timezone, user validation threshold, reusable-component scope, browser support, and owner.
- Current implementation reference: `sample/products/todolist/README.md`, `app/page.tsx`, `app/demo/todo-app.tsx`, `app/components/ui.tsx`, `app/actions.ts`, `app/todo-form.tsx`, `app/todo-row.tsx`, and `lib/todos.ts` in the current checkout. SQLite remains the primary route's database; the browser demo uses localStorage. The implementation separates the stores and does not provide sync or migration.
- This SRS is a draft input for review, not approval to implement or release. No implementation, participant study, build, or test is authorized by this document.
