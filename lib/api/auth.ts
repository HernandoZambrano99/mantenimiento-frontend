import { http } from "@/lib/api/http";
import type { LoginResponse } from "@/lib/types";

export const authApi = {
  login: (username: string, password: string) =>
    http
      .post<LoginResponse>("/api/v1/auth/login", { username, password })
      .then((r) => r.data),

  refresh: (refreshToken: string) =>
    http
      .post<LoginResponse>("/api/v1/auth/refresh", { refreshToken })
      .then((r) => r.data),

  changePassword: (currentPassword: string, newPassword: string) =>
    http
      .post<void>("/api/v1/auth/change-password", { currentPassword, newPassword })
      .then((r) => r.data),
};
