"use client";

import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { CalendarClock, User } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { cn, formatDate, isOverdue } from "@/lib/utils";
import type { Task } from "@/lib/types";

export function TaskCard({
  task,
  onEdit,
}: {
  task: Task;
  onEdit: (task: Task) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({ id: task.id });

  const overdue = isOverdue(task.dueDate) && task.status !== "DONE";
  const style = transform
    ? { transform: CSS.Translate.toString(transform) }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={() => onEdit(task)}
      {...attributes}
      {...listeners}
      className={cn(
        "group cursor-grab rounded-xl border border-slate-200 bg-white p-3 shadow-sm transition hover:shadow-md active:cursor-grabbing dark:border-slate-700 dark:bg-slate-800",
        isDragging && "opacity-50",
      )}
    >
      <p className="mb-1 line-clamp-2 text-sm font-medium text-slate-800 dark:text-slate-100">
        {task.title}
      </p>
      {task.description && (
        <p className="mb-2 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
          {task.description}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <Badge
          className={cn(
            overdue
              ? "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300"
              : "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300",
          )}
        >
          <CalendarClock className="h-3 w-3" />
          {formatDate(task.dueDate)}
        </Badge>
        <Badge className="bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300">
          <User className="h-3 w-3" />#{task.assignedToId}
        </Badge>
      </div>
    </div>
  );
}
