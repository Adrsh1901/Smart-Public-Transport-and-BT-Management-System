import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { adminApi } from "../../api";

const ADMIN_STORAGE_KEY = "smartbus_admin";
const ADMIN_TOKEN_KEY = "smartbus_admin_token";

const loadSavedAdmin = () => {
  try {
    const raw = localStorage.getItem(ADMIN_STORAGE_KEY);
    const token = localStorage.getItem(ADMIN_TOKEN_KEY);
    if (!raw || !token) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

export const loginAdminThunk = createAsyncThunk(
  "admin/login",
  async (payload, { rejectWithValue }) => {
    try {
      return await adminApi.loginAdmin(payload);
    } catch (err) {
      return rejectWithValue(err);
    }
  }
);

export const fetchAdminStatsThunk = createAsyncThunk(
  "admin/fetchStats",
  async (_, { rejectWithValue }) => {
    try {
      return await adminApi.fetchStats();
    } catch (err) {
      return rejectWithValue(err);
    }
  }
);

export const fetchAdminPassengersThunk = createAsyncThunk(
  "admin/fetchPassengers",
  async (_, { rejectWithValue }) => {
    try {
      return await adminApi.fetchPassengers();
    } catch (err) {
      return rejectWithValue(err);
    }
  }
);

const adminSlice = createSlice({
  name: "admin",
  initialState: {
    currentAdmin: loadSavedAdmin(),
    stats: null,
    passengers: [],
    loginLoading: false,
    statsLoading: false,
    passengersLoading: false,
    error: null,
  },
  reducers: {
    clearAdminError: (state) => {
      state.error = null;
    },
    logoutAdmin: (state) => {
      state.currentAdmin = null;
      state.stats = null;
      state.passengers = [];
      state.error = null;
      localStorage.removeItem(ADMIN_STORAGE_KEY);
      localStorage.removeItem(ADMIN_TOKEN_KEY);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginAdminThunk.pending, (state) => {
        state.loginLoading = true;
        state.error = null;
      })
      .addCase(loginAdminThunk.fulfilled, (state, action) => {
        state.loginLoading = false;
        const adminData = {
          email: action.payload.email,
          role: action.payload.role || "ADMIN",
        };
        state.currentAdmin = adminData;
        localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(adminData));
        if (action.payload.token) {
          localStorage.setItem(ADMIN_TOKEN_KEY, action.payload.token);
        }
      })
      .addCase(loginAdminThunk.rejected, (state, action) => {
        state.loginLoading = false;
        state.error = action.payload;
      })
      .addCase(fetchAdminStatsThunk.pending, (state) => {
        state.statsLoading = true;
      })
      .addCase(fetchAdminStatsThunk.fulfilled, (state, action) => {
        state.statsLoading = false;
        state.stats = action.payload;
      })
      .addCase(fetchAdminStatsThunk.rejected, (state, action) => {
        state.statsLoading = false;
        state.error = action.payload;
      })
      .addCase(fetchAdminPassengersThunk.pending, (state) => {
        state.passengersLoading = true;
      })
      .addCase(fetchAdminPassengersThunk.fulfilled, (state, action) => {
        state.passengersLoading = false;
        state.passengers = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchAdminPassengersThunk.rejected, (state, action) => {
        state.passengersLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearAdminError, logoutAdmin } = adminSlice.actions;
export default adminSlice.reducer;
