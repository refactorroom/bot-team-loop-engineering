"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Button, Card, EmptyState, PriorityBadge, SectionHeading } from "../components/ui";

type Priority = "high" | "medium" | "low";
type DemoTodo = { id: string; title: string; priority: Priority; dueDate: string; completed: boolean; createdAt: string };
const STORAGE_KEY = "daymark-demo-todos-v1";
const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Bangkok", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

export function DemoTodoApp() {
  const [todos, setTodos] = useState<DemoTodo[]>([]);
  const [ready, setReady] = useState(false);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [dueDate, setDueDate] = useState(today);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) setTodos(parsed as DemoTodo[]);
      }
    } catch {
      setError("Browser storage could not be read. Your demo tasks may not persist.");
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {
      setError("Browser storage is unavailable or full. Changes may not persist.");
    }
  }, [todos, ready]);

  const openToday = useMemo(() => todos.filter((todo) => !todo.completed && todo.dueDate === today()).sort((a, b) => rank(a.priority) - rank(b.priority) || a.createdAt.localeCompare(b.createdAt)), [todos]);
  const openOther = todos.filter((todo) => !todo.completed && todo.dueDate !== today());
  const completed = todos.filter((todo) => todo.completed);

  function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle || [...cleanTitle].length > 120) { setError("Enter a task title between 1 and 120 characters."); return; }
    setError("");
    setTodos((current) => [{ id: crypto.randomUUID(), title: cleanTitle, priority, dueDate, completed: false, createdAt: new Date().toISOString() }, ...current]);
    setTitle("");
  }

  function toggle(id: string) { setTodos((current) => current.map((todo) => todo.id === id ? { ...todo, completed: !todo.completed } : todo)); }
  function remove(id: string) { setTodos((current) => current.filter((todo) => todo.id !== id)); }

  return <main className="shell">
    <header className="topbar"><a className="wordmark" href="/">daymark<span>.</span></a><span className="local-label">LOCALSTORAGE DEMO</span></header>
    <section className="intro"><p className="eyebrow">TRY IT IN THIS BROWSER</p><h1>Make room for<br/><em>what matters.</em></h1><p className="subhead">Demo tasks stay in this browser’s local storage.</p><div className="date-line">{new Intl.DateTimeFormat("en", { weekday: "long", month: "long", day: "numeric", timeZone: "Asia/Bangkok" }).format(new Date())}</div></section>
    <Card className="demo-notice"><span>Demo storage</span><p>This demo saves on this device and browser. It is separate from the SQLite-backed app at <a href="/">the main page</a>.</p></Card>
    <section className="planner" aria-labelledby="today-heading"><SectionHeading eyebrow="PLAN WITH INTENTION" title="Today’s priorities" count={`${openToday.length} open`} />
      <form className="task-form" onSubmit={add}>
        <label className="sr-only" htmlFor="demo-title">Task title</label><input id="demo-title" value={title} onChange={(event) => setTitle(event.target.value)} maxLength={240} placeholder="What needs your attention?" required disabled={!ready} />
        <label className="sr-only" htmlFor="demo-priority">Priority</label><select id="demo-priority" value={priority} onChange={(event) => setPriority(event.target.value as Priority)} disabled={!ready}><option value="high">High priority</option><option value="medium">Medium priority</option><option value="low">Low priority</option></select>
        <label className="sr-only" htmlFor="demo-date">Plan for day</label><input id="demo-date" type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} required disabled={!ready} />
        <Button variant="primary" disabled={!ready}>Add task</Button>{error && <p className="error" role="alert">{error}</p>}
      </form>
      {!ready ? <p className="quiet-empty">Loading saved demo tasks…</p> : openToday.length ? <ul className="task-list">{openToday.map((todo) => <DemoRow key={todo.id} todo={todo} toggle={toggle} remove={remove} />)}</ul> : <EmptyState title="Your day is open." description="Add a task and choose what deserves your attention." />}
    </section>
    <section className="all-tasks"><SectionHeading eyebrow="KEEP THE MOMENTUM" title="Everything else" count={`${openOther.length} open`} />{openOther.length ? <ul className="task-list">{openOther.map((todo) => <DemoRow key={todo.id} todo={todo} toggle={toggle} remove={remove} />)}</ul> : <p className="quiet-empty">No other open tasks.</p>}</section>
    {completed.length > 0 && <section className="completed"><SectionHeading eyebrow="LOOK HOW FAR YOU’VE COME" title="Completed" count={String(completed.length)} /><ul className="task-list">{completed.map((todo) => <DemoRow key={todo.id} todo={todo} toggle={toggle} remove={remove} />)}</ul></section>}
    <footer>Demo data is saved locally in this browser only.</footer>
  </main>;
}

function rank(priority: Priority) { return priority === "high" ? 0 : priority === "medium" ? 1 : 2; }

function DemoRow({ todo, toggle, remove }: { todo: DemoTodo; toggle: (id: string) => void; remove: (id: string) => void }) {
  return <li className={`task-row ${todo.completed ? "is-done" : ""}`}><div className="task-main"><span className="task-title">{todo.title}</span><div className="task-meta"><PriorityBadge priority={todo.priority} /><span>{todo.dueDate === today() ? "Today" : todo.dueDate}</span></div></div><div className="task-actions"><Button onClick={() => toggle(todo.id)} aria-label={`${todo.completed ? "Reopen" : "Complete"} ${todo.title}`}>{todo.completed ? "Reopen" : "Mark done"}</Button><Button variant="danger" onClick={() => remove(todo.id)} aria-label={`Delete ${todo.title}`}>Delete</Button></div></li>;
}
