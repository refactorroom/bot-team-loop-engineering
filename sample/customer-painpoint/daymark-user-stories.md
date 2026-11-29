# Daymark Customer Pain Point · Proposed User Stories

**Status:** Draft for validation · **Revision:** 0.1 · **Date:** 2026-11-29

## Evidence status

- **User-stated pain:** The user reports not knowing what to prioritize or do today, difficulty managing tasks, marking tasks done, and tracking progress.
- **Validated customer evidence:** None supplied or collected for this draft. The statement above must not be presented as an interview finding or as representative of a customer segment.
- **Proposed stories:** The stories and acceptance criteria below translate the stated pain into testable product hypotheses. They need review with intended users and a named product owner.

## Proposed user stories

### US-1 · Choose a starting priority

As a person planning my day, I want to set priorities for my tasks and see today's highest-priority open work first, so I can choose what to focus on.

**Proposed acceptance criteria**

- I can assign High, Medium, or Low priority to a task.
- Today's open tasks are visually distinct from tasks planned for another day.
- Today's open tasks are ordered by my assigned priority, with a clear and stable tie order.
- Any suggested starting task explains that it is based on the priority I chose; the app does not imply it knows my goals.

### US-2 · Keep tasks manageable

As a person with tasks to manage, I want to capture a task and choose when I plan to do it, so I can keep today's work separate from everything else.

**Proposed acceptance criteria**

- I can add a task with a title, priority, and planned date.
- I can distinguish tasks planned for today from other open tasks.
- Invalid task details are explained, and my entered title remains available if saving fails.

### US-3 · Track completion

As a person working through my plan, I want to mark a task done and reopen it if needed, so the list reflects my actual progress.

**Proposed acceptance criteria**

- I can mark an open task complete and reopen a completed task.
- Only the selected task changes state.
- Completed tasks remain available for review.

### US-4 · Understand progress

As a person reviewing my day, I want to see what I completed and how much planned work remains, so I can understand my progress.

**Proposed acceptance criteria**

- The view shows completed-today and open-today information.
- The progress calculation and treatment of tasks added or completed around midnight are defined and consistent.
- An empty plan has a clear state and does not show a misleading progress value.

### US-5 · Use the demo in a browser (proposed extension)

As a person trying the demo, I want my task changes to remain after a page reload in the same browser, so I can continue the demo without setting tasks up again.

**Proposed acceptance criteria**

- In browser-storage demo mode, create, completion, reopen, and delete actions persist across reloads in the same browser profile.
- The active storage mode is visible, and the demo explains that browser data is local to that profile and may be removed by clearing browser data.
- Browser mode does not claim cloud backup or cross-device synchronization.

## Suggested validation

After owner approval and participant access, ask intended users to plan a day using their normal method and then an equivalent Daymark task set. Observe whether they independently choose a priority, record and organize tasks, update completion accurately, and explain their progress. Record task success, time to choose a starting task, state errors, prompts, and expectations about persistence. Agree the participant group, baseline method, success/stop rule, and decision owner before recruiting; none is established in this draft.

## Open questions

- Which user group and planning context are in scope, and how often does this problem occur?
- What signals make a priority useful to a user? Is manual priority sufficient?
- How should progress be calculated, including tasks planned for later dates and work crossing midnight?
- Is browser storage a separate demo mode alongside SQLite, and should users be able to move data between modes?
- Are these stories solving the reported pain in users' words, and what additional barriers or workarounds should be represented?
- Who approves participant research, the success threshold, and the product scope?
