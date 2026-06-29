"use client";

// Draggable card rendering a single task with priority, due date, and delete.
import { useState, type DragEvent } from "react";
import { useTaskStore } from "@/store/task-store";
import { cn, formatDate, priorityBadge } from "@/lib/utils";
import type { Task } from "@/types";

interface TaskCardProps {
  task: Task;
  onDragStart: (taskId: string) => void;
  onDragEnd: () => void;
}

export function TaskCard({ task, onDragStart, onDragEnd }: TaskCardProps) {
  const removeTask = useTaskStore((state) => state.removeTask);
  const [isDeleting, setIsDeleting] = useState(false);

  function handleDragStart(event: DragEvent<HTMLDivElement>) {
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", task.id);
    onDragStart(task.id);
  }

  async function handleDelete() {
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/tasks/${task.id}`, { method: "DELETE" });
      if (res.ok) {
        removeTask(task.id);
      } else {
        setIsDeleting(false);
      }
    } catch {
      setIsDeleting(false);
    }
  }

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={onDragEnd}
      className={cn(
        "group cursor-grab rounded-lg border border-slate-200 bg-white p-3 shadow-sm transition hover:shadow-md active:cursor-grabbing",
        isDeleting && "opacity-50",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-medium text-slate-800">{task.title}</p>
        <button
          type="button"
          onClick={handleDelete}
          disabled={isDeleting}
          aria-label="Delete task"
          className="text-slate-400 opacity-0 transition hover:text-red-600 group-hover:opacity-100"
        >
          ✕
        </button>
      </div>

      {task.description && (
        <p className="mt-1 line-clamp-2 text-xs text-slate-500">
          {task.description}
        </p>
      )}

      <div className="mt-3 flex items-center justify-between">
        <span
          className={cn(
            "rounded-full px-2 py-0.5 text-xs font-medium",
            priorityBadge(task.priority),
          )}
        >
          {task.priority}
        </span>
        {task.dueDate && (
          <span className="text-xs text-slate-400">
            {formatDate(task.dueDate)}
          </span>
        )}
      </div>
    </div>
  );
}
