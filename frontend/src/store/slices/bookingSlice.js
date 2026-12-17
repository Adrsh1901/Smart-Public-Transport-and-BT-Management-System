import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { bookingApi } from "../../api";

export const createBookingThunk = createAsyncThunk(
  "booking/create",
  async ({ passengerId, routeId, seatNumber }, { rejectWithValue }) => {
    try {
      return await bookingApi.createBooking({
        passengerId: Number(passengerId),
        routeId: Number(routeId),
        seatNumber: Number(seatNumber),
      });
    } catch (err) {
      return rejectWithValue(err);
    }
  }
);

export const cancelBookingThunk = createAsyncThunk(
  "booking/cancel",
  async ({ bookingId, busName, source, destination }, { rejectWithValue }) => {
    try {
      const response = await bookingApi.cancelBooking(bookingId);
      return {
        ...response,
        metaBus: { busName, source, destination },
      };
    } catch (err) {
      return rejectWithValue(err);
    }
  }
);

export const fetchAllBookingsThunk = createAsyncThunk(
  "booking/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      return await bookingApi.fetchAllBookings();
    } catch (err) {
      return rejectWithValue(err);
    }
  }
);

const bookingSlice = createSlice({
  name: "booking",
  initialState: {
    bookings: [],
    lastConfirmedBooking: null,
    fetchLoading: false,
    bookLoading: false,
    cancelLoadingId: null,
    error: null,
    successMessage: null,
  },
  reducers: {
    clearLastConfirmedBooking: (state) => {
      state.lastConfirmedBooking = null;
    },
    clearBookingFeedback: (state) => {
      state.error = null;
      state.successMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createBookingThunk.pending, (state) => {
        state.bookLoading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(createBookingThunk.fulfilled, (state, action) => {
        state.bookLoading = false;
        state.lastConfirmedBooking = action.payload.data;
        state.successMessage = action.payload.message;
        if (action.payload.data) {
          state.bookings.unshift(action.payload.data);
        }
      })
      .addCase(createBookingThunk.rejected, (state, action) => {
        state.bookLoading = false;
        state.error = action.payload;
      })
      .addCase(cancelBookingThunk.pending, (state, action) => {
        state.cancelLoadingId = action.meta.arg.bookingId;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(cancelBookingThunk.fulfilled, (state, action) => {
        state.cancelLoadingId = null;
        state.successMessage = action.payload.message;
        const cancelled = action.payload.data;
        const target = state.bookings.find(
          (b) => b.bookingId === cancelled.bookingId
        );
        if (target) {
          target.status = cancelled.status;
        }
      })
      .addCase(cancelBookingThunk.rejected, (state, action) => {
        state.cancelLoadingId = null;
        state.error = action.payload;
      })
      .addCase(fetchAllBookingsThunk.pending, (state) => {
        state.fetchLoading = true;
        state.error = null;
      })
      .addCase(fetchAllBookingsThunk.fulfilled, (state, action) => {
        state.fetchLoading = false;
        state.bookings = action.payload.data || [];
      })
      .addCase(fetchAllBookingsThunk.rejected, (state, action) => {
        state.fetchLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearLastConfirmedBooking, clearBookingFeedback } =
  bookingSlice.actions;
export default bookingSlice.reducer;
