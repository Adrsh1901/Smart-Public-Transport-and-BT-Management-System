import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { busApi } from "../../api";
import { createBookingThunk, cancelBookingThunk } from "./bookingSlice";

export const addBusThunk = createAsyncThunk(
  "bus/add",
  async (payload, { rejectWithValue }) => {
    try {
      return await busApi.addBus({
        ...payload,
        routeId: Number(payload.routeId),
        totalSeats: Number(payload.totalSeats),
      });
    } catch (err) {
      return rejectWithValue(err);
    }
  }
);

export const fetchAllBusesThunk = createAsyncThunk(
  "bus/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      return await busApi.fetchAllBuses();
    } catch (err) {
      return rejectWithValue(err);
    }
  }
);

export const searchBusesThunk = createAsyncThunk(
  "bus/search",
  async ({ source, destination }, { rejectWithValue }) => {
    try {
      return await busApi.searchBuses({ source, destination });
    } catch (err) {
      return rejectWithValue(err);
    }
  }
);

export const fetchBookedSeatsThunk = createAsyncThunk(
  "bus/fetchBookedSeats",
  async (busId, { rejectWithValue }) => {
    try {
      const seats = await busApi.fetchBookedSeats(busId);
      return { busId, seats: Array.isArray(seats) ? seats : [] };
    } catch (err) {
      return rejectWithValue(err);
    }
  }
);

export const deleteBusThunk = createAsyncThunk(
  "bus/delete",
  async (busId, { rejectWithValue }) => {
    try {
      const res = await busApi.deleteBus(busId);
      return { busId, message: res.message || "Coach deleted" };
    } catch (err) {
      return rejectWithValue(err);
    }
  }
);

const busSlice = createSlice({
  name: "bus",
  initialState: {
    buses: [],
    searchResults: [],
    bookedSeatsByBusId: {},
    hasSearched: false,
    searchFilters: {
      source: "Bhopal",
      destination: "Indore",
      date: new Date().toISOString().split("T")[0],
    },
    addLoading: false,
    fetchLoading: false,
    searchLoading: false,
    error: null,
    successMessage: null,
  },
  reducers: {
    setSearchFilters: (state, action) => {
      state.searchFilters = { ...state.searchFilters, ...action.payload };
    },
    clearSearchResults: (state) => {
      state.searchResults = [];
      state.hasSearched = false;
    },
    clearBusFeedback: (state) => {
      state.error = null;
      state.successMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addBusThunk.pending, (state) => {
        state.addLoading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(addBusThunk.fulfilled, (state, action) => {
        state.addLoading = false;
        const created = action.payload;
        state.successMessage = "Coach registered successfully";
        if (created) {
          const normalized = {
            busId: created.id,
            routeId: created.route?.id,
            busNumber: created.busNumber,
            busName: created.busName,
            busType: created.busType || "AC",
            source: created.route?.source || "",
            destination: created.route?.destination || "",
            departureTime: created.departureTime,
            arrivalTime: created.arrivalTime,
            totalSeats: created.totalSeats,
            availableSeats: created.availableSeats,
            fare: created.route?.fare || 0,
          };
          state.buses.unshift(normalized);
        }
      })
      .addCase(addBusThunk.rejected, (state, action) => {
        state.addLoading = false;
        state.error = action.payload;
      })
      .addCase(fetchAllBusesThunk.pending, (state) => {
        state.fetchLoading = true;
      })
      .addCase(fetchAllBusesThunk.fulfilled, (state, action) => {
        state.fetchLoading = false;
        state.buses = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchAllBusesThunk.rejected, (state, action) => {
        state.fetchLoading = false;
        state.error = action.payload;
      })
      .addCase(searchBusesThunk.pending, (state) => {
        state.searchLoading = true;
        state.error = null;
      })
      .addCase(searchBusesThunk.fulfilled, (state, action) => {
        state.searchLoading = false;
        state.hasSearched = true;
        state.searchResults = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(searchBusesThunk.rejected, (state, action) => {
        state.searchLoading = false;
        state.hasSearched = true;
        state.error = action.payload;
      })
      .addCase(fetchBookedSeatsThunk.fulfilled, (state, action) => {
        const { busId, seats } = action.payload;
        state.bookedSeatsByBusId[busId] = seats;
      })
      .addCase(deleteBusThunk.fulfilled, (state, action) => {
        state.buses = state.buses.filter((b) => b.busId !== action.payload.busId);
      })
      .addCase(createBookingThunk.fulfilled, (state, action) => {
        const booking = action.payload;
        const busId = booking?.busId;
        const seatsCount = booking?.seatsBooked || 1;
        const updateSeatCount = (list) => {
          const item = list.find((b) => b.busId === busId);
          if (item && item.availableSeats >= seatsCount) {
            item.availableSeats -= seatsCount;
          }
        };
        updateSeatCount(state.searchResults);
        updateSeatCount(state.buses);
        if (busId && booking?.seatNumber) {
          const existing = state.bookedSeatsByBusId[busId] || [];
          if (!existing.includes(booking.seatNumber)) {
            state.bookedSeatsByBusId[busId] = [...existing, booking.seatNumber];
          }
        }
      })
      .addCase(cancelBookingThunk.fulfilled, (state, action) => {
        const cancelled = action.payload;
        const busId = cancelled?.busId;
        const updateAvail = (list) => {
          const item = list.find((b) => b.busId === busId);
          if (item && typeof cancelled.availableSeats === "number") {
            item.availableSeats = cancelled.availableSeats;
          }
        };
        updateAvail(state.searchResults);
        updateAvail(state.buses);
        if (busId && cancelled?.seatNumber && state.bookedSeatsByBusId[busId]) {
          state.bookedSeatsByBusId[busId] = state.bookedSeatsByBusId[busId].filter(
            (s) => s !== cancelled.seatNumber
          );
        }
      });
  },
});

export const { setSearchFilters, clearSearchResults, clearBusFeedback } =
  busSlice.actions;
export default busSlice.reducer;
