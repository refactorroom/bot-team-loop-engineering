import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { Priority } from "@/lib/todos";

export function Button({ variant = "secondary", className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "danger" }) {
  const styles = { primary: "add-button", secondary: "secondary-button", danger: "delete-button" };
  return <button {...props} className={`${styles[variant]} ${className}`.trim()} />;
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  return <span className={`priority ${priority}`}>{priority[0].toUpperCase() + priority.slice(1)} priority</span>;
}

export function SectionHeading({ eyebrow, title, count, id }: { eyebrow: string; title: string; count?: string; id?: string }) {
  return <div className="section-heading"><div><p className="eyebrow">{eyebrow}</p><h2 id={id}>{title}</h2></div>{count && <span className="count-pill">{count}</span>}</div>;
}

export function EmptyState({ title, description }: { title: string; description: string }) {
  return <div className="empty-state"><span className="empty-mark" aria-hidden="true">✳</span><p>{title}</p><span>{description}</span></div>;
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`ui-card ${className}`.trim()}>{children}</section>;
}
