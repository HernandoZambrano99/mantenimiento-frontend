"use client";

import { useDroppable } from "@dnd-kit/core";
import { STATUS_META } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { TaskCard } from "@/components/board/TaskCard";
import { Spinner } from "@/components/ui/Spinner";
import type { Task, TaskStatus } from "@/lib/types";

export function KanbanColumn({
  status,
  tasks,
  onEdit,
  loading,
}: {
  status: TaskStatus;
  tasks: Task[];
  onEdit: (task: Task) => void;
  loading: boolean;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: status });
  const meta = STATUS_META[status];

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "flex min-h-[60vh] flex-col rounded-2xl border border-t-4 bg-slate-50/60 p-3 transition dark:bg-slate-900/40",
        meta.accent,
        isOver
          ? "ring-2 ring-blue-400/50"
          : "border-slate-200 dark:border-slate-800",
      )}
    >
      <div className="mb-3 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span className={cn("h-2.5 w-2.5 rounded-full", meta.dot)} />
          <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            {meta.label}
          </h3>
        </div>
        <span className="rounded-full bg-white px-2 py-0.5 text-xs font-medium text-slate-500 shadow-sm dark:bg-slate-800 dark:text-slate-400">
          {tasks.length}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2">
        {loading && tasks.length === 0 && (
          <div className="flex justify-center py-8">
            <Spinner className="h-6 w-6 text-slate-400" />
          </div>
        )}
        {!loading && tasks.length === 0 && (
          <p className="py-8 text-center text-xs text-slate-400">Sin tareas</p>
        )}
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onEdit={onEdit} />
        ))}
      </div>
    </div>
  );
}
