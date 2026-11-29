import { listTodos } from "@/lib/todos";
import { TodoForm } from "./todo-form";
import { TodoRow } from "./todo-row";
import { EmptyState, SectionHeading } from "./components/ui";

export const dynamic = "force-dynamic";

function localDate() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Bangkok", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}

export default function Home() {
  const todos = listTodos();
  const open = todos.filter((todo) => !todo.completed);
  const doneToday = todos.filter((todo) => todo.completed && todo.completedAt && new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Bangkok", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(todo.completedAt)) === localDate()).length;
  const plannedToday = open.filter((todo) => todo.dueDate === localDate());
  const dateLabel = new Intl.DateTimeFormat("en", { weekday: "long", month: "long", day: "numeric", timeZone: "Asia/Bangkok" }).format(new Date());

  return <main className="shell">
    <header className="topbar"><a className="wordmark" href="/">daymark<span>.</span></a><nav className="top-nav"><a href="/demo">Browser demo</a><span className="local-label">PERSONAL WORKSPACE</span></nav></header>
    <section className="intro"><p className="eyebrow">YOUR DAY, IN FOCUS</p><h1>Make room for<br/><em>what matters.</em></h1><p className="subhead">A clear plan for today, with every small win in view.</p><div className="date-line">{dateLabel}</div></section>
    <section className="summary" aria-label="Task progress">
      <div><strong>{plannedToday.length}</strong><span>to focus on today</span></div><div><strong>{doneToday}</strong><span>completed today</span></div><div className="progress-wrap"><div className="progress-caption"><span>Today’s progress</span><span>{plannedToday.length + doneToday ? Math.round(doneToday / (plannedToday.length + doneToday) * 100) : 0}%</span></div><div className="progress-track"><span style={{ width: `${plannedToday.length + doneToday ? Math.round(doneToday / (plannedToday.length + doneToday) * 100) : 0}%` }} /></div></div>
    </section>
    {plannedToday[0] && <aside className="suggestion" aria-label="Suggested next task"><span className="suggestion-icon">↗</span><div><p className="eyebrow">A PLACE TO START</p><strong>{plannedToday[0].title}</strong><span>Suggested first because it has the highest priority you assigned for today.</span></div><span className={`priority ${plannedToday[0].priority}`}>{plannedToday[0].priority} priority</span></aside>}
    <section className="planner" aria-labelledby="today-heading"><SectionHeading id="today-heading" eyebrow="PLAN WITH INTENTION" title="Today’s priorities" count={`${plannedToday.length} open`} />
      <TodoForm today={localDate()} />
      {plannedToday.length ? <ul className="task-list">{plannedToday.map((todo) => <TodoRow key={todo.id} todo={todo} />)}</ul> : <EmptyState title="Your day is open." description="Add a task and choose what deserves your attention." />}
    </section>
    <section className="all-tasks" aria-labelledby="all-heading"><SectionHeading id="all-heading" eyebrow="KEEP THE MOMENTUM" title="Everything else" count={`${open.length} open`} />
      {open.filter((todo) => todo.dueDate !== localDate()).length ? <ul className="task-list">{open.filter((todo) => todo.dueDate !== localDate()).map((todo) => <TodoRow key={todo.id} todo={todo} />)}</ul> : <p className="quiet-empty">No other open tasks. You’re all caught up.</p>}
    </section>
    {todos.some((todo) => todo.completed) && <section className="completed" aria-labelledby="done-heading"><SectionHeading id="done-heading" eyebrow="LOOK HOW FAR YOU’VE COME" title="Completed" count={String(todos.filter((todo) => todo.completed).length)} /><ul className="task-list">{todos.filter((todo) => todo.completed).map((todo) => <TodoRow key={todo.id} todo={todo} />)}</ul></section>}
    <footer>Small steps count. Keep moving at your pace.</footer>
  </main>;
}
