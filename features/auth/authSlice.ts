'use client'
import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";

type User = {
    email: string;
};

type AuthState = {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
};

const initialState: AuthState = {
  user: null,
  token: null,
  loading: false,
  error: null,
};

// Async thunk for logging in. Expects the server to return { user, token } on success.
export const loginUser = createAsyncThunk<
  { user: User; token: string },
  string,
  { rejectValue: string }
>("auth/loginUser", async (email, thunkAPI) => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://api.bitechx.com";
  try {
    const res = await fetch(`${API_BASE_URL}/auth`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
    })

    if (!res.ok) {
      const text = await res.text();
      return thunkAPI.rejectWithValue(text || res.statusText);
    }
    const data = await res.json();

    if (typeof data.token === "string" && !data.user) {
      return { user: { email }, token: data.token };
    }

    return data as { user: User; token: string };
  } catch (err: unknown) {
    const message =
      typeof err === "string"
        ? err
        : err && typeof (err as Record<string, unknown>).message === "string"
        ? (err as Record<string, unknown>).message as string
        : "Network error";
    return thunkAPI.rejectWithValue(message);
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginStart(state) {
      state.loading = true;
      state.error = null;
    },
    loginSuccess(state, action: PayloadAction<{ user: User; token: string }>) {
      state.loading = false;
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.error = null;
    },
    loginFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },
    logout(state) {
      state.user = null;
      state.token = null;
      state.error = null;
      state.loading = false;
    },
    setUser(state, action: PayloadAction<User | null>) {
      state.user = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message || "Login failed";
      });
  },
});

export const { loginStart, loginSuccess, loginFailure, logout, setUser } = authSlice.actions;

export default authSlice.reducer;
