# Daymark: plan your day and keep track of progress

**Who this is for:** A person using the Daymark todo sample as a personal task list.

> **Draft status:** This guide is based on the sample README and current application source. The running interface was not browser-verified for this documentation pass. Confirm the visible labels and recovery messages before treating it as a verified manual.

Daymark helps you collect tasks, choose a priority and planned day, focus on today's work, and see what you have completed. It does not choose priorities for you; the priority labels and “A place to start” cue reflect the choices you make.

## Add a task

1. In **Today’s priorities**, enter a short task in **What needs your attention?**
2. Choose **High priority**, **Medium priority**, or **Low priority**. New tasks start at Medium.
3. Choose a **Plan for day** date. The form starts with the date Daymark considers today.
4. Select **Add task**.

Task titles must contain 1–120 characters after surrounding spaces are removed. When Daymark rejects a submitted title, priority, or date, it shows an error under the form. If saving fails, the title stays in the field; refresh to check whether the task was saved before trying again.

## Decide what to work on today

Open tasks planned for today appear under **Today’s priorities**. They are ordered by priority: High, then Medium, then Low. When there is at least one open task for today, **A place to start** highlights the highest-priority task you assigned.

**Everything else** lists open tasks planned for another day. You can’t change a task’s title, priority, or date after adding it in this sample; delete it and add it again if those details need to change.

## Mark work complete

- Select **Mark done** when you finish a task. Daymark saves the change and moves the task into **Completed**.
- Select **Reopen** if you need to return a completed task to open work.
- Select **Delete**, then **Confirm** to permanently remove a task. Select **Cancel** to keep it.

If Daymark cannot confirm a completion or deletion, it asks you to refresh and reconcile the saved task before trying again.

## If Daymark cannot load tasks

The sample has a recovery screen with **Couldn’t load tasks.** It says to check the database path and permissions, then select **Retry**. See the [sample README](../products/todolist/README.md) for the database location and setup instructions.

## Read today’s progress

- **To focus on today** counts open tasks planned for today.
- **Completed today** counts tasks completed during the current Asia/Bangkok calendar day.
- **Today’s progress** is the completed-today count divided by the completed-today count plus open tasks planned for today.

The **Completed** section contains all completed tasks, including tasks completed on earlier days. It appears when at least one completed task exists.

> **Count note:** The number shown beside **Everything else** currently counts all open tasks, including today’s tasks, while that section lists only tasks planned for another day. Use the visible rows as the list of tasks in that section.

## Your data and this sample

The main page saves tasks in a SQLite database on the machine running Daymark and keeps them when the app is restarted with the same database. The **Browser demo** at `/demo` saves tasks in that browser's `localStorage`; it is separate from the SQLite task list, stays within the same browser profile, and does not sync or back up to another device. Clearing the browser's site data can remove demo tasks. The sample is single-user with no sign-in or multi-user separation. Avoid entering sensitive task information.

The shared interface uses reusable buttons, priority badges, section headings, empty states, and cards. These are presentation components; they do not sync data between storage modes.

The sample does not automatically prioritize tasks, send reminders, repeat tasks, or sync between devices. For setup and local run instructions, see the [Daymark sample README](../products/todolist/README.md).
