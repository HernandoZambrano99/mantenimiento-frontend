"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchTasks } from "@/store/tasksSlice";
import { Button } from "@/components/ui/Button";
import { KanbanBoard } from "@/components/board/KanbanBoard";
import { TaskFilters } from "@/components/board/TaskFilters";
import { TaskFormModal } from "@/components/board/TaskFormModal";
import type { Task } from "@/lib/types";

export default function BoardPage() {
  const dispatch = useAppDispatch();
  const { filters, loading } = useAppSelector((s) => s.tasks);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Task | null>(null);

  useEffect(() => {
    dispatch(fetchTasks(filters));
  }, [dispatch, filters]);

  function openCreate() {
    setEditing(null);
    setModalOpen(true);
  }

  function openEdit(task: Task) {
    setEditing(task);
    setModalOpen(true);
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Tablero de tareas
          </h1>
          <p className="text-sm text-slate-500">
            Arrastra una tarjeta entre columnas para cambiar su estado.
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          Nueva tarea
        </Button>
      </div>

      <TaskFilters />

      <KanbanBoard onEdit={openEdit} loading={loading} />

      <TaskFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        task={editing}
      />
    </div>
  );
}
