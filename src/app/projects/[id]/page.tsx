// Project detail page: loads a project's tasks and renders the kanban board.
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { KanbanBoard } from "@/components/kanban-board";
import type { Task, TaskPriority, TaskStatus } from "@/types";

interface ProjectPageProps {
  params: { id: string };
}

export default async function ProjectBoardPage({ params }: ProjectPageProps) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    redirect("/login");
  }

  const project = await prisma.project.findUnique({
    where: { id: params.id },
    include: { tasks: { orderBy: { createdAt: "desc" } } },
  });

  if (!project || project.ownerId !== session.user.id) {
    notFound();
  }

  // Serialize Prisma records into the client-facing Task shape.
  const tasks: Task[] = project.tasks.map((task) => ({
    id: task.id,
    title: task.title,
    description: task.description,
    status: task.status as TaskStatus,
    priority: task.priority as TaskPriority,
    dueDate: task.dueDate ? task.dueDate.toISOString() : null,
    createdAt: task.createdAt.toISOString(),
    updatedAt: task.updatedAt.toISOString(),
    projectId: task.projectId,
    assigneeId: task.assigneeId,
  }));

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <header className="mb-8">
        <Link
          href="/projects"
          className="text-sm font-medium text-slate-500 hover:text-slate-800"
        >
          ← Projects
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-slate-900">
          {project.name}
        </h1>
        {project.description && (
          <p className="mt-1 text-sm text-slate-500">{project.description}</p>
        )}
      </header>

      <KanbanBoard projectId={project.id} initialTasks={tasks} />
    </main>
  );
}
