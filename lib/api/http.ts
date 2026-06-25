import axios, {
  AxiosError,
  type InternalAxiosRequestConfig,
} from "axios";
import { API_BASE_URL, STORAGE_KEYS } from "@/lib/constants";
import type { ApiError, LoginResponse, Role } from "@/lib/types";

type RetriableConfig = InternalAxiosRequestConfig & { _retry?: boolean };

export const tokenStore = {
  get(): string | null {
    return typeof window === "undefined"
      ? null
      : localStorage.getItem(STORAGE_KEYS.token);
  },
  getRefresh(): string | null {
    return typeof window === "undefined"
      ? null
      : localStorage.getItem(STORAGE_KEYS.refreshToken);
  },
  getRole(): Role | null {
    return typeof window === "undefined"
      ? null
      : (localStorage.getItem(STORAGE_KEYS.role) as Role | null);
  },
  set(res: LoginResponse): void {
    localStorage.setItem(STORAGE_KEYS.token, res.accessToken);
    localStorage.setItem(STORAGE_KEYS.refreshToken, res.refreshToken);
    localStorage.setItem(STORAGE_KEYS.role, res.role);
  },
  clear(): void {
    localStorage.removeItem(STORAGE_KEYS.token);
    localStorage.removeItem(STORAGE_KEYS.refreshToken);
    localStorage.removeItem(STORAGE_KEYS.role);
  },
};

export const http = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

http.interceptors.request.use((config) => {
  const token = tokenStore.get();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

function redirectToLogin(): void {
  tokenStore.clear();
  if (typeof window !== "undefined" && !window.location.pathname.startsWith("/login")) {
    window.location.href = "/login";
  }
}

http.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<ApiError>) => {
    const original = error.config as RetriableConfig | undefined;
    const isAuthCall = original?.url?.includes("/api/v1/auth/");

    if (error.response?.status === 401 && original && !original._retry && !isAuthCall) {
      const refreshToken = tokenStore.getRefresh();
      if (refreshToken) {
        original._retry = true;
        try {
          const { data } = await axios.post<LoginResponse>(
            `${API_BASE_URL}/api/v1/auth/refresh`,
            { refreshToken },
          );
          tokenStore.set(data);
          original.headers.Authorization = `Bearer ${data.accessToken}`;
          return http(original);
        } catch {
          redirectToLogin();
        }
      } else {
        redirectToLogin();
      }
    }
    return Promise.reject(error);
  },
);

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as ApiError | undefined;
    return data?.message ?? error.message ?? "Error inesperado";
  }
  return "Error inesperado";
}
