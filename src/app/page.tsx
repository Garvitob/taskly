// Dashboard: server-rendered overview of the authenticated user's projects.
import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    redirect("/login");
  }

  const projects = await prisma.project.findMany({
    where: { ownerId: session.user.id },
    orderBy: { updatedAt: "desc" },
    include: { _count: { select: { tasks: true } } },
  });

  const totalTasks = projects.reduce((sum, p) => sum + p._count.tasks, 0);

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-sm text-slate-500">
            Welcome back, {session.user.name ?? session.user.email}.
          </p>
        </div>
        <Link
          href="/api/auth/signout"
          className="text-sm font-medium text-slate-500 hover:text-slate-800"
        >
          Sign out
        </Link>
      </header>

      <section className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
        <StatCard label="Projects" value={projects.length} />
        <StatCard label="Tasks" value={totalTasks} />
        <Link
          href="/projects"
          className="flex items-center justify-center rounded-xl bg-blue-600 px-4 py-6 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
        >
          Manage Projects →
        </Link>
      </section>

      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
          Recent Projects
        </h2>
        {projects.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
            No projects yet.{" "}
            <Link href="/projects" className="font-medium text-blue-600">
              Create your first project
            </Link>
            .
          </p>
        ) : (
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {projects.slice(0, 6).map((project) => (
              <li key={project.id}>
                <Link
                  href={`/projects/${project.id}`}
                  className="block rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
                >
                  <p className="font-medium text-slate-800">{project.name}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {project._count.tasks} task
                    {project._count.tasks === 1 ? "" : "s"}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-4 py-6 text-center shadow-sm">
      <p className="text-3xl font-bold text-slate-900">{value}</p>
      <p className="mt-1 text-xs uppercase tracking-wide text-slate-500">
        {label}
      </p>
    </div>
  );
}
