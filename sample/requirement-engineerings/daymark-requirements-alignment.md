# Daymark user-guide and requirements alignment

**Status:** Draft alignment note for the Daymark todo sample. This is not an approved product decision.

## Source status

Related drafts in this folder: [Product Requirements](daymark-product-requirements.md) and [SRS](daymark-srs.md). This note aligns observed implementation behavior with those drafts; the human owner still needs to approve requirements and open decisions.

## User needs and current behavior

| User need | Current sample behavior | Status / evidence |
| --- | --- | --- |
| Choose what deserves attention today | User assigns High, Medium, or Low; open tasks planned for today are ordered by that priority. The first task is highlighted as a place to start. | Implemented; priorities are user-selected, not generated. `products/todolist/app/page.tsx`, `app/todo-form.tsx`, `lib/todos.ts` |
| Separate today's work from other tasks | Today’s priorities shows open tasks with today's date; Everything else shows open tasks with another date. “Today” is calculated in Asia/Bangkok. | Implemented; `products/todolist/app/page.tsx` |
| Manage tasks | Add tasks; mark them done; reopen them; permanently delete after an inline confirmation. Editing task fields after creation is not available. | Implemented; `products/todolist/app/todo-form.tsx`, `app/todo-row.tsx`, `app/actions.ts` |
| Track daily progress | Shows today's open count, tasks completed today, a percentage, and a completed-task list. Completed tasks stay available in Completed. | Implemented; percentage is based on today's completed tasks plus today's open tasks. `products/todolist/app/page.tsx` |
| Keep task data | The current sample uses SQLite and persists data in the configured local database file. | Implemented; single-user sample with no login or multi-user isolation. `products/todolist/README.md`, `lib/todos.ts` |
| Try browser-only demo storage | `/demo` stores task changes in this browser's `localStorage`, separately from the SQLite page. | Implemented; reload persistence applies only in the same browser profile. No sync or migration between stores. `products/todolist/app/demo/todo-app.tsx` |
| Reuse common interface pieces | Main route and demo share buttons, priority badges, section headings, empty state, and card components. | Implemented in `products/todolist/app/components/ui.tsx`; design-system approval and broader component API remain open. |

## Requested directions that are not current user features

- **Browser-localStorage demo:** Implemented as a separate `/demo` route. It does not interact with, migrate to, or sync with SQLite. The user's requested browser-local storage behavior is implemented; retention beyond the browser profile is not provided.
- **Reusable interface components:** Implemented as shared `Button`, `PriorityBadge`, `SectionHeading`, `EmptyState`, and `Card` helpers. Whether this satisfies a broader shared design-system contract remains an owner decision.
- **Product outcome — unvalidated:** The README frames the idea as a pilot hypothesis and says no customer validation has run. Do not claim that Daymark reduces decision time or improves completion until a study and success rule are approved and completed.

## Requirement decisions to confirm

1. Is Asia/Bangkok the intended definition of “today” for every user, or should it follow the user's local timezone?
2. Should the number beside Everything else count only the rows in that section? In the current page, the badge uses the total number of open tasks while the list excludes today's tasks.
3. Should users be able to edit or reschedule an existing task, or is delete-and-recreate sufficient for this sample?
4. What recovery or export behavior, if any, is expected if a user clears browser data for the localStorage demo?

## Evidence limit

This alignment is based on source and README review. It is not a browser-observed walkthrough. The companion [Daymark user guide](daymark-user-guide.md) remains a draft until live labels and states are checked.
