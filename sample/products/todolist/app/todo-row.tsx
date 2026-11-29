"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { removeTodo, toggleTodo } from "./actions";
import type { Todo } from "@/lib/todos";
import { Button, PriorityBadge } from "./components/ui";

const priorityLabel = { high: "High", medium: "Medium", low: "Low" };
const todayInBangkok = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Bangkok", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

export function TodoRow({ todo }: { todo: Todo }) {
  const [pending, startTransition] = useTransition();
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const change = (work: () => Promise<void>) => startTransition(async () => {
    setError("");
    try { await work(); router.refresh(); }
    catch { setError("Could not confirm the change. Refresh to reconcile the saved task before trying again."); router.refresh(); }
  });
  return <li className={`task-row ${todo.completed ? "is-done" : ""}`}>
    <div className="task-main">
      <span className="task-title">{todo.title}</span>
      <div className="task-meta"><PriorityBadge priority={todo.priority} /><span>{todo.dueDate === todayInBangkok() ? "Today" : todo.dueDate}</span></div>
      {error && <p className="error" role="alert">{error}</p>}
    </div>
    <div className="task-actions">
      <Button disabled={pending} onClick={() => change(() => toggleTodo(todo.id, !todo.completed))} aria-label={`${todo.completed ? "Reopen" : "Complete"} ${todo.title}`}>
        {pending ? "Saving…" : todo.completed ? "Reopen" : "Mark done"}
      </Button>
      {!confirming ? <Button variant="danger" disabled={pending} onClick={() => setConfirming(true)} aria-label={`Delete ${todo.title}`}>Delete</Button> : <>
        <span className="confirm-label">Delete?</span>
        <Button variant="danger" disabled={pending} onClick={() => change(async () => { await removeTodo(todo.id); setConfirming(false); })}>Confirm</Button>
        <Button disabled={pending} onClick={() => setConfirming(false)}>Cancel</Button>
      </>}
    </div>
    <span className="sr-only" aria-live="polite">{todo.completed ? "Completed" : "Open"}</span>
  </li>;
}
