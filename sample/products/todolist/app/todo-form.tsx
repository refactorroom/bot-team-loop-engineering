"use client";

import { useActionState, useState } from "react";
import { addTodo } from "./actions";
import { Button } from "./components/ui";

const initialState: { error?: string } = {};

export function TodoForm({ today }: { today: string }) {
  const [title, setTitle] = useState("");
  const [state, action, pending] = useActionState(async (_previous: { error?: string }, formData: FormData) => {
    const result = await addTodo(formData);
    if (!result.error) setTitle("");
    return result;
  }, initialState);
  return <form action={action} className="task-form" aria-describedby={state.error ? "form-error" : undefined}>
    <label className="sr-only" htmlFor="title">Task title</label>
    <input id="title" name="title" value={title} onChange={(event) => setTitle(event.target.value)} maxLength={240} placeholder="What needs your attention?" required disabled={pending} />
    <label className="sr-only" htmlFor="priority">Priority</label>
    <select id="priority" name="priority" defaultValue="medium" aria-label="Priority" disabled={pending}>
      <option value="high">High priority</option><option value="medium">Medium priority</option><option value="low">Low priority</option>
    </select>
    <label className="sr-only" htmlFor="dueDate">Plan for day</label>
    <input id="dueDate" name="dueDate" type="date" defaultValue={today} aria-label="Plan for day" required disabled={pending} />
    <Button variant="primary" disabled={pending}>{pending ? "Adding…" : "Add task"}</Button>
    {state.error && <p id="form-error" className="error" role="alert">{state.error}</p>}
  </form>;
}
