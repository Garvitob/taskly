"use client";

// Kanban board: seeds the task store and renders drag-and-drop status columns.
import { useEffect, useState, type DragEvent } from "react";
import { useTaskStore } from "@/store/task-store";
import { TaskCard } from "@/components/task-card";
import { TaskForm } from "@/components/task-form";
import { cn } from "@/lib/utils";
import { BOARD_COLUMNS, type Task, type TaskStatus } from "@/types";

interface KanbanBoardProps {
  projectId: string;
  initialTasks: Task[];
}

export function KanbanBoard({ projectId, initialTasks }: KanbanBoardProps) {
  const tasks = useTaskStore((state) => state.tasks);
  const setTasks = useTaskStore((state) => state.setTasks);
  const moveTask = useTaskStore((state) => state.moveTask);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [overColumn, setOverColumn] = useState<TaskStatus | null>(null);

  useEffect(() => {
    setTasks(initialTasks);
  }, [initialTasks, setTasks]);

  async function handleDrop(status: TaskStatus) {
    const taskId = draggingId;
    setDraggingId(null);
    setOverColumn(null);
    if (!taskId) return;

    const task = tasks.find((t) => t.id === taskId);
    if (!task || task.status === status) return;

    const previousStatus = task.status;
    moveTask(taskId, status); // optimistic update

    try {
      const res = await fetch(`/api/tasks/${taskId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) {
        moveTask(taskId, previousStatus); // revert on failure
      }
    } catch {
      moveTask(taskId, previousStatus);
    }
  }

  function handleDragOver(event: DragEvent<HTMLDivElement>, status: TaskStatus) {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    setOverColumn(status);
  }

  return (
    <div className="space-y-6">
      <TaskForm projectId={projectId} />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {BOARD_COLUMNS.map((column) => {
          const columnTasks = tasks.filter(
            (task) => task.status === column.status,
          );
          return (
            <div
              key={column.status}
              onDragOver={(event) => handleDragOver(event, column.status)}
              onDragLeave={() => setOverColumn(null)}
              onDrop={() => handleDrop(column.status)}
              className={cn(
                "flex min-h-[12rem] flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 transition",
                overColumn === column.status && "border-blue-400 bg-blue-50",
              )}
            >
              <div className="flex items-center justify-between px-1">
                <h3 className="text-sm font-semibold text-slate-700">
                  {column.title}
                </h3>
                <span className="rounded-full bg-slate-200 px-2 py-0.5 text-xs text-slate-600">
                  {columnTasks.length}
                </span>
              </div>

              {columnTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onDragStart={setDraggingId}
                  onDragEnd={() => setDraggingId(null)}
                />
              ))}

              {columnTasks.length === 0 && (
                <p className="px-1 py-6 text-center text-xs text-slate-400">
                  Drop tasks here
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
