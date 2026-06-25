import { http } from "@/lib/api/http";
import type { User, UserRequest } from "@/lib/types";

export const usersApi = {
  list: () => http.get<User[]>("/api/v1/users").then((r) => r.data),

  create: (body: UserRequest) =>
    http.post<User>("/api/v1/users", body).then((r) => r.data),

  update: (id: number, body: UserRequest) =>
    http.put<User>(`/api/v1/users/${id}`, body).then((r) => r.data),

  remove: (id: number) =>
    http.delete<void>(`/api/v1/users/${id}`).then((r) => r.data),

  toggleActive: (id: number) =>
    http.patch<void>(`/api/v1/users/${id}/toggle-active`).then((r) => r.data),
};
