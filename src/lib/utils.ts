// Shared UI helpers: class merging, date formatting, and task display metadata.
import type { TaskPriority, TaskStatus } from "@/types";

/** Join truthy class name fragments into a single className string. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Format an ISO date string or Date as a short, human-readable label. */
export function formatDate(value: string | Date | null | undefined): string {
  if (!value) return "";
  const date = typeof value === "string" ? new Date(value) : value;
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

const PRIORITY_STYLES: Record<TaskPriority, string> = {
  LOW: "bg-slate-100 text-slate-700",
  MEDIUM: "bg-amber-100 text-amber-800",
  HIGH: "bg-red-100 text-red-700",
};

/** Tailwind classes used to badge a task by priority. */
export function priorityBadge(priority: TaskPriority): string {
  return PRIORITY_STYLES[priority];
}

const STATUS_LABELS: Record<TaskStatus, string> = {
  TODO: "To Do",
  IN_PROGRESS: "In Progress",
  DONE: "Done",
};

/** Human-readable label for a task status. */
export function statusLabel(status: TaskStatus): string {
  return STATUS_LABELS[status];
}
