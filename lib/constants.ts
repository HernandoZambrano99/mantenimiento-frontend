import type { TaskStatus } from "@/lib/types";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8081";

export const STORAGE_KEYS = {
  token: "mnt_token",
  refreshToken: "mnt_refresh_token",
  role: "mnt_role",
} as const;

export const STATUS_ORDER: TaskStatus[] = ["TODO", "IN_PROGRESS", "DONE"];

export interface StatusMeta {
  label: string;
  /** column header accent */
  accent: string;
  /** small badge classes */
  badge: string;
  /** status dot */
  dot: string;
}

export const STATUS_META: Record<TaskStatus, StatusMeta> = {
  TODO: {
    label: "Por hacer",
    accent: "border-t-slate-400",
    badge: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
    dot: "bg-slate-400",
  },
  IN_PROGRESS: {
    label: "En progreso",
    accent: "border-t-blue-500",
    badge: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
    dot: "bg-blue-500",
  },
  DONE: {
    label: "Finalizada",
    accent: "border-t-emerald-500",
    badge: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
    dot: "bg-emerald-500",
  },
};

export const SORT_OPTIONS: { value: string; label: string }[] = [
  { value: "dueDate", label: "Vencimiento" },
  { value: "title", label: "Título" },
  { value: "status", label: "Estado" },
  { value: "createdAt", label: "Creación" },
];
