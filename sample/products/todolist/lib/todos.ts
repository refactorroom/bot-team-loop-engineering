import "server-only";
import { DatabaseSync } from "node:sqlite";
import path from "node:path";

export type Priority = "high" | "medium" | "low";
export type Todo = { id: number; title: string; priority: Priority; dueDate: string; completed: boolean; completedAt: string | null; createdAt: string };

let database: DatabaseSync | undefined;

function db(): DatabaseSync {
  if (database) return database;
  const filename = process.env.TODO_DB_PATH;
  if (!filename || !path.isAbsolute(filename)) {
    throw new Error("TODO_DB_PATH must be set to an absolute path outside the project directory.");
  }
  const relativeToProject = path.relative(process.cwd(), filename);
  if (relativeToProject === "" || (!relativeToProject.startsWith(`..${path.sep}`) && relativeToProject !== ".." && !path.isAbsolute(relativeToProject))) {
    throw new Error("TODO_DB_PATH must point outside the project directory.");
  }
  database = new DatabaseSync(filename);
  database.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS todos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL CHECK(length(title) BETWEEN 1 AND 120),
      priority TEXT NOT NULL CHECK(priority IN ('high','medium','low')),
      due_date TEXT NOT NULL,
      completed INTEGER NOT NULL DEFAULT 0 CHECK(completed IN (0,1)),
      completed_at TEXT,
      created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
    );
  `);
  const columns = database.prepare("PRAGMA table_info(todos)").all() as Array<{ name: string }>;
  if (!columns.some((column) => column.name === "completed_at")) database.exec("ALTER TABLE todos ADD COLUMN completed_at TEXT");
  return database;
}

export function listTodos(): Todo[] {
  const rows = db().prepare(`SELECT id, title, priority, due_date AS dueDate, completed, completed_at AS completedAt, created_at AS createdAt
    FROM todos ORDER BY completed ASC, due_date ASC, CASE priority WHEN 'high' THEN 0 WHEN 'medium' THEN 1 ELSE 2 END, created_at DESC, id DESC`).all() as Array<Record<string, unknown>>;
  return rows.map((row) => ({
    id: Number(row.id), title: String(row.title), priority: row.priority as Priority,
    dueDate: String(row.dueDate), completed: Number(row.completed) === 1,
    completedAt: row.completedAt == null ? null : String(row.completedAt), createdAt: String(row.createdAt),
  }));
}

export function createTodo(title: string, priority: Priority, dueDate: string): void {
  db().prepare("INSERT INTO todos (title, priority, due_date) VALUES (?, ?, ?)").run(title, priority, dueDate);
}

export function setTodoCompleted(id: number, completed: boolean): void {
  db().prepare("UPDATE todos SET completed = ?, completed_at = CASE WHEN ? = 1 THEN strftime('%Y-%m-%dT%H:%M:%fZ','now') ELSE NULL END WHERE id = ?").run(completed ? 1 : 0, completed ? 1 : 0, id);
}

export function deleteTodo(id: number): void {
  db().prepare("DELETE FROM todos WHERE id = ?").run(id);
}
