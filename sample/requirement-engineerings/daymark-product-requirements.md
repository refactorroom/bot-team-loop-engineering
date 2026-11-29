# Daymark Product Requirements

**Status:** Draft for product-owner review · **Revision:** 0.1 · **Date:** 2026-11-29

## Problem and intended outcome

The reported problem is that people may not know what to prioritize or do today, have difficulty managing tasks, marking work done, and tracking progress. This is a problem statement supplied for this pilot, not yet supported by interview or usage evidence.

**Hypothesis (unvalidated):** A simple daily task list that lets a person choose priorities, plan tasks for today, mark them complete, and see progress will help them decide what to do and recognize what they have accomplished.

**Outcome to validate:** People can select a meaningful task for today, keep its state accurate as they work, and correctly understand their day's progress with less effort than in their usual workflow.

## Users and scope

- **Primary user (proposed):** One person planning and tracking their own daily work in a personal workspace.
- **In scope:** Create and manage tasks; choose a priority; plan a day; view today's open tasks separately from other open tasks; complete and reopen work; review completed work and a daily progress summary.
- **Demo request:** Provide a demo mode that stores data in browser `localStorage`, in addition to the existing SQLite-backed sample. Treat these as explicitly separate storage modes unless the owner chooses a migration/sync design. Data in localStorage is scoped to a browser profile and device and does not inherently sync or back up.
- **Reusable components request:** Build reusable system components for task entry, priority selection, task rows/actions, and progress summary. Exact component boundaries and whether this means UI components only or a shared design system are open.
- **Out of scope (proposed):** Accounts, collaboration, cloud sync, automated priority recommendations, reminders, and public hosting.

## Product requirements

| ID | Requirement | Observable acceptance outcome |
|---|---|---|
| PR-1 | A person can capture a task with a title, one of High/Medium/Low priority, and a planned date. | Valid task appears in the list with the chosen values; invalid values are rejected with a clear message. |
| PR-2 | A person can identify open tasks planned for today and distinguish them from other open tasks. | Today's tasks and other open tasks are presented in separately labeled groups. |
| PR-3 | A person can mark a task done and reopen it. | The chosen task changes state and the view reflects the change. Repeating the requested state change does not produce an inconsistent state. |
| PR-4 | A person can review completed tasks and today's progress. | Completed tasks remain reviewable; summary counts and progress are calculated from a documented, understandable denominator. |
| PR-5 | The product helps a person decide where to start without taking priority control away from them. | A suggested starting task, if shown, is selected from the person's own priority and date choices and labeled as a suggestion, not an automated judgment. |
| PR-6 | SQLite mode retains data across page reloads and application restarts using the same database. | Existing persistence remains available in the current single-user local demo. |
| PR-7 | A separate browser-storage demo mode persists its data across reloads in the same browser profile. | In localStorage mode, create, complete, reopen, and delete state survive reload; a clear mode/data boundary is visible. No claim of cross-device sync is made. |
| PR-8 | Common task and progress UI is implemented as reusable system components. | Shared components support the agreed props/state contract and are reused by the applicable view(s), without coupling presentation to a storage implementation. |
| PR-9 | The demo communicates storage behavior and protects against accidental loss. | The user can tell which mode is active and understands that clearing browser data can remove localStorage-mode tasks. Any mode-switch behavior is defined before implementation. |

## Lightweight validation proposal

After human-owner approval and participant access, compare a participant's usual planning workflow with an equivalent Daymark session. Ask them to identify a priority, capture tasks, mark a completed task, and explain their progress. Do not infer product success from a code demo alone.

Record per session: whether a priority is selected without help; whether task state matches the participant's intent; whether they can accurately explain progress; time to choose a first task; prompts, errors, or recovery; and which storage behavior they expect. Compare with the same participant's baseline workflow. Define a sample size and pass/stop rule with the product owner before recruiting; neither is established here.

## Assumptions and open questions

1. Is the intended customer pain statement confirmed by actual users, and which user group and context matter most?
2. Is the localStorage mode a second selectable demo backend, a replacement for SQLite, or a separate browser-only prototype? Should data ever migrate between modes?
3. What should “today's progress” mean: completed today divided by tasks planned for today, all tasks assigned to today, or another denominator? How should tasks added/completed after midnight count?
4. Is priority strictly user-set (current behavior) or should the product recommend a priority? This draft assumes user-set only.
5. What does “reusable system components” mean: reusable components within this sample, or a shared design system/package? Which consumers and accessibility contract are required?
6. Who owns product approval, participant access, the success/stop rule, and implementation authorization?
7. What browser support and data-retention expectations apply to the localStorage demo?

## Evidence and decision gates

- **Known from supplied material:** `sample/products/todolist/README.md` describes a local, single-user Next.js sample with SQLite persistence, user-set priorities, daily planning, completion, and progress. Source code was read to understand the current behavior.
- **User-provided, unverified:** The pain statement and request for localStorage demo storage and reusable system components.
- **Not available:** Customer interviews, observed usage, baseline metrics, approved success threshold, named decision owner, and a decision on dual-storage behavior.
- **Gate:** Treat this document as a proposal. A human product owner must resolve the open questions and approve a versioned scope before implementation or participant recruitment.
