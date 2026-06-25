"use client";

import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { applyLocalStatus, changeTaskStatus } from "@/store/tasksSlice";
import { STATUS_ORDER } from "@/lib/constants";
import { KanbanColumn } from "@/components/board/KanbanColumn";
import { useToast } from "@/components/ui/Toast";
import type { Task, TaskStatus } from "@/lib/types";

export function KanbanBoard({
  onEdit,
  loading,
}: {
  onEdit: (task: Task) => void;
  loading: boolean;
}) {
  const dispatch = useAppDispatch();
  const items = useAppSelector((s) => s.tasks.items);
  const { toast } = useToast();
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
  );

  async function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over) return;

    const taskId = Number(active.id);
    const newStatus = over.id as TaskStatus;
    const task = items.find((t) => t.id === taskId);
    if (!task || task.status === newStatus) return;

    const previous = task.status;
    dispatch(applyLocalStatus({ id: taskId, status: newStatus }));
    try {
      await dispatch(changeTaskStatus({ id: taskId, status: newStatus })).unwrap();
    } catch (error) {
      dispatch(applyLocalStatus({ id: taskId, status: previous }));
      toast(
        typeof error === "string" ? error : "No se pudo cambiar el estado",
        "error",
      );
    }
  }

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {STATUS_ORDER.map((status) => (
          <KanbanColumn
            key={status}
            status={status}
            tasks={items.filter((t) => t.status === status)}
            onEdit={onEdit}
            loading={loading}
          />
        ))}
      </div>
    </DndContext>
  );
}
