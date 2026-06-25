import { http } from "@/lib/api/http";
import type {
  PageResponse,
  Task,
  TaskFilters,
  TaskRequest,
  TaskStatus,
} from "@/lib/types";

function cleanParams(filters: TaskFilters): Record<string, string | number> {
  return Object.fromEntries(
    Object.entries(filters).filter(
      ([, v]) => v !== undefined && v !== null && v !== "",
    ),
  ) as Record<string, string | number>;
}

export const tasksApi = {
  search: (filters: TaskFilters) =>
    http
      .get<PageResponse<Task>>("/api/v1/tasks", { params: cleanParams(filters) })
      .then((r) => r.data),

  getById: (id: number) =>
    http.get<Task>(`/api/v1/tasks/${id}`).then((r) => r.data),

  create: (body: TaskRequest) =>
    http.post<Task>("/api/v1/tasks", body).then((r) => r.data),

  update: (id: number, body: TaskRequest) =>
    http.put<Task>(`/api/v1/tasks/${id}`, body).then((r) => r.data),

  changeStatus: (id: number, status: TaskStatus) =>
    http
      .patch<Task>(`/api/v1/tasks/${id}/status`, { status })
      .then((r) => r.data),

  remove: (id: number) =>
    http.delete<void>(`/api/v1/tasks/${id}`).then((r) => r.data),
};
