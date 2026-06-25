import { z } from "zod";
import { todayISO } from "@/lib/utils";

export const loginSchema = z.object({
  username: z.string().trim().min(1, "El usuario es obligatorio"),
  password: z.string().min(1, "La contraseña es obligatoria"),
});
export type LoginFormValues = z.infer<typeof loginSchema>;

export const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "El título es obligatorio")
    .max(150, "Máximo 150 caracteres"),
  description: z
    .string()
    .trim()
    .max(1000, "Máximo 1000 caracteres")
    .optional(),
  dueDate: z
    .string()
    .min(1, "La fecha de vencimiento es obligatoria")
    .refine((v) => v >= todayISO(), "La fecha no puede ser pasada"),
  status: z.enum(["TODO", "IN_PROGRESS", "DONE"]),
  // Kept as string in the form (select value); converted on submit. Empty = self-assign.
  assignedToId: z.string().optional(),
});
export type TaskFormValues = z.infer<typeof taskSchema>;

export const userSchema = z.object({
  firstName: z.string().trim().min(1, "El nombre es obligatorio").max(100, "Máximo 100 caracteres"),
  lastName: z.string().trim().min(1, "El apellido es obligatorio").max(100, "Máximo 100 caracteres"),
  email: z.email("Email inválido").max(150, "Máximo 150 caracteres"),
  username: z
    .string()
    .trim()
    .min(3, "Mínimo 3 caracteres")
    .max(50, "Máximo 50 caracteres"),
  password: z
    .string()
    .min(8, "Mínimo 8 caracteres")
    .max(100, "Máximo 100 caracteres"),
  role: z.enum(["ADMIN", "USER"]),
});
export type UserFormValues = z.infer<typeof userSchema>;
