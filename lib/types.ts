export type Role = "ADMIN" | "USER";

export type TaskStatus = "TODO" | "IN_PROGRESS" | "DONE";

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  role: Role;
}

export interface Task {
  id: number;
  title: string;
  description: string | null;
  status: TaskStatus;
  dueDate: string; // ISO yyyy-MM-dd
  createdById: number;
  assignedToId: number;
}

export interface TaskRequest {
  title: string;
  description?: string | null;
  dueDate: string;
  assignedToId?: number | null;
  status?: TaskStatus;
}

export interface TaskFilters {
  status?: TaskStatus;
  assignedToId?: number;
  createdById?: number;
  dueDateFrom?: string;
  dueDateTo?: string;
  search?: string;
  sortBy?: string;
  sortDirection?: "ASC" | "DESC";
  page?: number;
  size?: number;
}

export interface PageResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  role: Role;
  active: boolean;
}

export interface UserRequest {
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  password: string;
  role: Role;
}

export interface ApiError {
  message: string;
}
