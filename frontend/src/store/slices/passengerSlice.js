import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { passengerApi } from "../../api";

const STORAGE_KEY = "smartbus_passenger";

const loadSavedPassenger = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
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
      })
      .addCase(registerPassengerThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearPassengerFeedback, logoutPassenger } =
  passengerSlice.actions;
export default passengerSlice.reducer;
