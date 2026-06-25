"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { createTask, deleteTask, updateTask } from "@/store/tasksSlice";
import { taskSchema, type TaskFormValues } from "@/lib/validation/schemas";
import { usersApi } from "@/lib/api/users";
import { getErrorMessage } from "@/lib/api/http";
import { STATUS_META, STATUS_ORDER } from "@/lib/constants";
import { todayISO } from "@/lib/utils";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import type { Task, TaskRequest, User } from "@/lib/types";

const emptyValues: TaskFormValues = {
  title: "",
  description: "",
  dueDate: todayISO(),
  status: "TODO",
  assignedToId: "",
};

export function TaskFormModal({
  open,
  onClose,
  task,
}: {
  open: boolean;
  onClose: () => void;
  task: Task | null;
}) {
  const dispatch = useAppDispatch();
  const role = useAppSelector((s) => s.auth.role);
  const { toast } = useToast();
  const [users, setUsers] = useState<User[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
    defaultValues: emptyValues,
  });

  useEffect(() => {
    if (!open) return;
    reset(
      task
        ? {
            title: task.title,
            description: task.description ?? "",
            dueDate: task.dueDate,
            status: task.status,
            assignedToId: String(task.assignedToId),
          }
        : emptyValues,
    );
  }, [open, task, reset]);

  useEffect(() => {
    if (open && role === "ADMIN") {
      usersApi
        .list()
        .then(setUsers)
        .catch(() => setUsers([]));
    }
  }, [open, role]);

  async function onSubmit(values: TaskFormValues) {
    const body: TaskRequest = {
      title: values.title,
      description: values.description?.trim() ? values.description.trim() : undefined,
      dueDate: values.dueDate,
      status: values.status,
      assignedToId: values.assignedToId ? Number(values.assignedToId) : undefined,
    };
    setSubmitting(true);
    try {
      if (task) {
        await dispatch(updateTask({ id: task.id, body })).unwrap();
        toast("Tarea actualizada", "success");
      } else {
        await dispatch(createTask(body)).unwrap();
        toast("Tarea creada", "success");
      }
      onClose();
    } catch (error) {
      toast(typeof error === "string" ? error : getErrorMessage(error), "error");
    } finally {
      setSubmitting(false);
    }
  }

  async function onDelete() {
    if (!task) return;
    if (!confirm("¿Eliminar esta tarea?")) return;
    try {
      await dispatch(deleteTask(task.id)).unwrap();
      toast("Tarea eliminada", "success");
      onClose();
    } catch (error) {
      toast(typeof error === "string" ? error : "No se pudo eliminar", "error");
    }
  }

  return (
    <Modal open={open} onClose={onClose} title={task ? "Editar tarea" : "Nueva tarea"}>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <Input
          label="Título"
          placeholder="Revisar bomba de agua..."
          error={errors.title?.message}
          {...register("title")}
        />
        <Textarea
          label="Descripción"
          rows={3}
          placeholder="Detalles de la tarea..."
          error={errors.description?.message}
          {...register("description")}
        />
        <div className="grid grid-cols-2 gap-3">
          <Input
            type="date"
            label="Vencimiento"
            min={todayISO()}
            error={errors.dueDate?.message}
            {...register("dueDate")}
          />
          <Select label="Estado" error={errors.status?.message} {...register("status")}>
            {STATUS_ORDER.map((s) => (
              <option key={s} value={s}>
                {STATUS_META[s].label}
              </option>
            ))}
          </Select>
        </div>

        {role === "ADMIN" ? (
          <Select label="Asignar a" {...register("assignedToId")}>
            <option value="">— Yo mismo —</option>
            {users.map((u) => (
              <option key={u.id} value={u.id}>
                {u.firstName} {u.lastName} (@{u.username})
              </option>
            ))}
          </Select>
        ) : (
          <Input
            label="Asignar a (ID de usuario, opcional)"
            type="number"
            min={1}
            placeholder="Vacío = asignada a mí"
            {...register("assignedToId")}
          />
        )}

        <div className="mt-2 flex items-center justify-between">
          {task ? (
            <Button type="button" variant="danger" onClick={onDelete}>
              Eliminar
            </Button>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <Button type="button" variant="secondary" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" loading={submitting}>
              {task ? "Guardar" : "Crear"}
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  );
}
