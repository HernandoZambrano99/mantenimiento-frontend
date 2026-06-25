import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getErrorMessage, tokenStore } from "@/lib/api/http";
import { authApi } from "@/lib/api/auth";
import type { Role } from "@/lib/types";

interface AuthState {
  token: string | null;
  role: Role | null;
  status: "idle" | "loading" | "authenticated";
  error: string | null;
  hydrated: boolean;
}

const initialState: AuthState = {
  token: null,
  role: null,
  status: "idle",
  error: null,
  hydrated: false,
};

export const login = createAsyncThunk(
  "auth/login",
  async (
    credentials: { username: string; password: string },
    { rejectWithValue },
  ) => {
    try {
      const res = await authApi.login(credentials.username, credentials.password);
      tokenStore.set(res);
      return res;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    /** Rehydrate auth state from localStorage on first client render. */
    hydrate(state) {
      state.token = tokenStore.get();
      state.role = tokenStore.getRole();
      state.status = state.token ? "authenticated" : "idle";
      state.hydrated = true;
    },
    logout(state) {
      tokenStore.clear();
      state.token = null;
      state.role = null;
      state.status = "idle";
      state.error = null;
    },
    clearAuthError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.token = action.payload.accessToken;
        state.role = action.payload.role;
        state.status = "authenticated";
      })
      .addCase(login.rejected, (state, action) => {
        state.status = "idle";
        state.error = (action.payload as string) ?? "No se pudo iniciar sesión";
      });
  },
});

export const { hydrate, logout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;
