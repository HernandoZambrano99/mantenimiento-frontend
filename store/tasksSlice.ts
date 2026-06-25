import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { getErrorMessage } from "@/lib/api/http";
import { tasksApi } from "@/lib/api/tasks";
import type { Task, TaskFilters, TaskRequest, TaskStatus } from "@/lib/types";

interface TasksState {
  items: Task[];
  loading: boolean;
  error: string | null;
  filters: TaskFilters;
  totalElements: number;
  totalPages: number;
}

const initialState: TasksState = {
  items: [],
  loading: false,
  error: null,
  filters: { sortBy: "dueDate", sortDirection: "ASC", page: 0, size: 100 },
  totalElements: 0,
  totalPages: 0,
};

export const fetchTasks = createAsyncThunk(
  "tasks/fetch",
  async (filters: TaskFilters, { rejectWithValue }) => {
    try {
      return await tasksApi.search(filters);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const createTask = createAsyncThunk(
  "tasks/create",
  async (body: TaskRequest, { rejectWithValue }) => {
    try {
      return await tasksApi.create(body);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const updateTask = createAsyncThunk(
  "tasks/update",
  async ({ id, body }: { id: number; body: TaskRequest }, { rejectWithValue }) => {
    try {
      return await tasksApi.update(id, body);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const changeTaskStatus = createAsyncThunk(
  "tasks/changeStatus",
  async (
    { id, status }: { id: number; status: TaskStatus },
    { rejectWithValue },
  ) => {
    try {
      return await tasksApi.changeStatus(id, status);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const deleteTask = createAsyncThunk(
  "tasks/delete",
  async (id: number, { rejectWithValue }) => {
    try {
      await tasksApi.remove(id);
      return id;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    setFilters(state, action: PayloadAction<Partial<TaskFilters>>) {
      state.filters = { ...state.filters, ...action.payload };
    },
    /** Optimistic move used by the Kanban drag handler. */
    applyLocalStatus(
      state,
      action: PayloadAction<{ id: number; status: TaskStatus }>,
    ) {
      const task = state.items.find((t) => t.id === action.payload.id);
      if (task) task.status = action.payload.status;
    },
    clearTasksError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.content;
        state.totalElements = action.payload.totalElements;
        state.totalPages = action.payload.totalPages;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) ?? "No se pudieron cargar las tareas";
      })
      .addCase(createTask.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        const i = state.items.findIndex((t) => t.id === action.payload.id);
        if (i !== -1) state.items[i] = action.payload;
      })
      .addCase(changeTaskStatus.fulfilled, (state, action) => {
        const i = state.items.findIndex((t) => t.id === action.payload.id);
        if (i !== -1) state.items[i] = action.payload;
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t.id !== action.payload);
      });
  },
});

export const { setFilters, applyLocalStatus, clearTasksError } =
  tasksSlice.actions;
export default tasksSlice.reducer;
