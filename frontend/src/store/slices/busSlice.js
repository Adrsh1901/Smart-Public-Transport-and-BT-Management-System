import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { busApi } from "../../api";
import { createBookingThunk, cancelBookingThunk } from "./bookingSlice";

export const addBusThunk = createAsyncThunk(
  "bus/add",
  async (payload, { rejectWithValue }) => {
    try {
      return await busApi.addBus({
        ...payload,
        totalSeats: Number(payload.totalSeats),
      });
    } catch (err) {
      return rejectWithValue(err);
    }
  }
);

export const searchBusesThunk = createAsyncThunk(
  "bus/search",
  async ({ source, destination, date }, { rejectWithValue }) => {
    try {
      return await busApi.searchBuses({ source, destination, date });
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
    hasSearched: false,
    searchFilters: {
      source: "Bhopal",
      destination: "Indore",
      date: new Date().toISOString().split("T")[0],
    },
    addLoading: false,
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
        state.successMessage = action.payload.message;
        if (action.payload.data) {
          state.buses.unshift(action.payload.data);
        }
      })
      .addCase(addBusThunk.rejected, (state, action) => {
        state.addLoading = false;
        state.error = action.payload;
      })
      .addCase(searchBusesThunk.pending, (state) => {
        state.searchLoading = true;
        state.error = null;
      })
      .addCase(searchBusesThunk.fulfilled, (state, action) => {
        state.searchLoading = false;
        state.hasSearched = true;
        state.searchResults = action.payload.data || [];
      })
      .addCase(searchBusesThunk.rejected, (state, action) => {
        state.searchLoading = false;
        state.hasSearched = true;
        state.error = action.payload;
      })
      .addCase(createBookingThunk.fulfilled, (state, action) => {
        const bookedRouteId = Number(action.meta.arg.routeId);
        const bus = state.searchResults.find(
          (item) => item.routeId === bookedRouteId
        );
        if (bus && bus.availableSeats > 0) {
          bus.availableSeats -= 1;
        }
      })
      .addCase(cancelBookingThunk.fulfilled, (state, action) => {
        const { availableSeats } = action.payload.data || {};
        const { busName, source, destination } = action.payload.metaBus || {};
        if (typeof availableSeats === "number") {
          const matchingBus = state.searchResults.find(
            (item) =>
              item.busName === busName &&
              item.source === source &&
              item.destination === destination
          );
          if (matchingBus) {
            matchingBus.availableSeats = availableSeats;
          }
        }
      });
  },
});

export const { setSearchFilters, clearSearchResults, clearBusFeedback } =
  busSlice.actions;
export default busSlice.reducer;
