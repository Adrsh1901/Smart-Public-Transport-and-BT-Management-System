import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { bookingApi } from "../../api";
import { normalizeBooking } from "../../utils/formatters";

export const createBookingThunk = createAsyncThunk(
  "booking/create",
  async ({ passengerId, busId, seatsBooked = 1, seatNumber = null }, { rejectWithValue }) => {
    try {
      const raw = await bookingApi.createBooking({
        passengerId: Number(passengerId),
        busId: Number(busId),
        seatsBooked: Number(seatsBooked),
        seatNumber: seatNumber ? Number(seatNumber) : null,
      });
      return normalizeBooking(raw);
    } catch (err) {
      return rejectWithValue(err);
    }
  }
);

export const cancelBookingThunk = createAsyncThunk(
  "booking/cancel",
  async ({ bookingId }, { rejectWithValue }) => {
    try {
      const response = await bookingApi.cancelBooking(bookingId);
      const normalized = normalizeBooking(response?.data || response);
      return {
        ...normalized,
        bookingId: normalized?.bookingId || bookingId,
        availableSeats: response?.availableSeats ?? normalized?.availableSeats,
        message: response?.message || "Booking cancelled and seats restored",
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
      const list = await bookingApi.fetchAllBookings();
      return Array.isArray(list) ? list.map(normalizeBooking) : [];
    } catch (err) {
      return rejectWithValue(err);
    }
  }
);

export const fetchMyBookingsThunk = createAsyncThunk(
  "booking/fetchMy",
  async (_, { rejectWithValue }) => {
    try {
      const list = await bookingApi.fetchMyBookings();
      return Array.isArray(list) ? list.map(normalizeBooking) : [];
    } catch (err) {
      return rejectWithValue(err);
    }
  }
);

const bookingSlice = createSlice({
  name: "booking",
  initialState: {
    bookings: [],
    myBookings: [],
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
        state.lastConfirmedBooking = action.payload;
        state.successMessage = "Booking confirmed!";
        if (action.payload) {
          state.bookings.unshift(action.payload);
          state.myBookings.unshift(action.payload);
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
        const cancelledId = action.payload.bookingId;
        const markCancelled = (list) => {
          const target = list.find((b) => b.bookingId === cancelledId);
          if (target) target.status = "CANCELLED";
        };
        markCancelled(state.bookings);
        markCancelled(state.myBookings);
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
        state.bookings = action.payload;
      })
      .addCase(fetchAllBookingsThunk.rejected, (state, action) => {
        state.fetchLoading = false;
        state.error = action.payload;
      })
      .addCase(fetchMyBookingsThunk.pending, (state) => {
        state.fetchLoading = true;
        state.error = null;
      })
      .addCase(fetchMyBookingsThunk.fulfilled, (state, action) => {
        state.fetchLoading = false;
        state.myBookings = action.payload;
      })
      .addCase(fetchMyBookingsThunk.rejected, (state, action) => {
        state.fetchLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearLastConfirmedBooking, clearBookingFeedback } =
  bookingSlice.actions;
export default bookingSlice.reducer;
