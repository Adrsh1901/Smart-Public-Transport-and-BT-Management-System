import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { passengerApi } from "../../api";

const STORAGE_KEY = "smartbus_passenger";
const TOKEN_KEY = "smartbus_passenger_token";

const loadSavedPassenger = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const token = localStorage.getItem(TOKEN_KEY);
    if (!raw || !token) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

export const registerPassengerThunk = createAsyncThunk(
  "passenger/register",
  async (payload, { rejectWithValue }) => {
    try {
      return await passengerApi.registerPassenger(payload);
    } catch (err) {
      return rejectWithValue(err);
    }
  }
);

export const loginPassengerThunk = createAsyncThunk(
  "passenger/login",
  async (payload, { rejectWithValue }) => {
    try {
      return await passengerApi.loginPassenger(payload);
    } catch (err) {
      return rejectWithValue(err);
    }
  }
);

const passengerSlice = createSlice({
  name: "passenger",
  initialState: {
    currentPassenger: loadSavedPassenger(),
    loading: false,
    error: null,
    successMessage: null,
  },
  reducers: {
    clearPassengerFeedback: (state) => {
      state.error = null;
      state.successMessage = null;
    },
    logoutPassenger: (state) => {
      state.currentPassenger = null;
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(TOKEN_KEY);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerPassengerThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(registerPassengerThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.currentPassenger = action.payload.data;
        state.successMessage = action.payload.message;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(action.payload.data));
        if (action.payload.token) {
          localStorage.setItem(TOKEN_KEY, action.payload.token);
        }
      })
      .addCase(registerPassengerThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(loginPassengerThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(loginPassengerThunk.fulfilled, (state, action) => {
        state.loading = false;
        const p = {
          passengerId: action.payload.passengerId,
          name: action.payload.name || action.payload.email?.split("@")[0] || "Passenger",
          email: action.payload.email,
          phone: action.payload.phone || "",
        };
        state.currentPassenger = p;
        state.successMessage = "Welcome back!";
        localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
        if (action.payload.token) {
          localStorage.setItem(TOKEN_KEY, action.payload.token);
        }
      })
      .addCase(loginPassengerThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearPassengerFeedback, logoutPassenger } =
  passengerSlice.actions;
export default passengerSlice.reducer;
