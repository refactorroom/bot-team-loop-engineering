"use server";

import { revalidatePath } from "next/cache";
import { createTodo, deleteTodo, setTodoCompleted, type Priority } from "@/lib/todos";

const validDate = (value: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
};

export async function addTodo(formData: FormData): Promise<{ error?: string }> {
  const title = String(formData.get("title") ?? "").trim();
  const priority = String(formData.get("priority") ?? "medium") as Priority;
  const dueDate = String(formData.get("dueDate") ?? "");
  if (!title || [...title].length > 120) return { error: "Enter a task title between 1 and 120 characters." };
  if (!["high", "medium", "low"].includes(priority)) return { error: "Choose a valid priority." };
  if (!validDate(dueDate)) return { error: "Choose a valid day for this task." };
  try { createTodo(title, priority, dueDate); revalidatePath("/"); return {}; }
  catch { return { error: "Could not save the task. Your text is still here; refresh to check its status before retrying." }; }
}

export async function toggleTodo(id: number, completed: boolean): Promise<void> {
  if (!Number.isSafeInteger(id) || id < 1) throw new Error("Invalid task id.");
  setTodoCompleted(id, completed);
  revalidatePath("/");
}

export async function removeTodo(id: number): Promise<void> {
  if (!Number.isSafeInteger(id) || id < 1) throw new Error("Invalid task id.");
  deleteTodo(id);
  revalidatePath("/");
}
