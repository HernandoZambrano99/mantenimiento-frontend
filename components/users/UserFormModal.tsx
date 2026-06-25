"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { usersApi } from "@/lib/api/users";
import { getErrorMessage } from "@/lib/api/http";
import { userSchema, type UserFormValues } from "@/lib/validation/schemas";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import type { User } from "@/lib/types";

const emptyValues: UserFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  username: "",
  password: "",
  role: "USER",
};

export function UserFormModal({
  open,
  onClose,
  user,
  onSaved,
}: {
  open: boolean;
  onClose: () => void;
  user: User | null;
  onSaved: () => void;
}) {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UserFormValues>({
    resolver: zodResolver(userSchema),
    defaultValues: emptyValues,
  });

  useEffect(() => {
    if (!open) return;
    reset(
      user
        ? {
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            username: user.username,
            password: "",
            role: user.role,
          }
        : emptyValues,
    );
  }, [open, user, reset]);

  async function onSubmit(values: UserFormValues) {
    setSubmitting(true);
    try {
      if (user) await usersApi.update(user.id, values);
      else await usersApi.create(values);
      toast(user ? "Usuario actualizado" : "Usuario creado", "success");
      onSaved();
      onClose();
    } catch (error) {
      toast(getErrorMessage(error), "error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Modal open={open} onClose={onClose} title={user ? "Editar usuario" : "Nuevo usuario"}>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3">
          <Input label="Nombre" error={errors.firstName?.message} {...register("firstName")} />
          <Input label="Apellido" error={errors.lastName?.message} {...register("lastName")} />
        </div>
        <Input label="Email" type="email" error={errors.email?.message} {...register("email")} />
        <Input label="Usuario" error={errors.username?.message} {...register("username")} />
        <Input
          label="Contraseña"
          type="password"
          error={errors.password?.message}
          {...register("password")}
        />
        {user && (
          <p className="-mt-2 text-xs text-slate-400">
            La API exige una contraseña al editar, pero no cambia la actual.
          </p>
        )}
        <Select label="Rol" error={errors.role?.message} {...register("role")}>
          <option value="USER">USER</option>
          <option value="ADMIN">ADMIN</option>
        </Select>
        <div className="mt-2 flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" loading={submitting}>
            {user ? "Guardar" : "Crear"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
