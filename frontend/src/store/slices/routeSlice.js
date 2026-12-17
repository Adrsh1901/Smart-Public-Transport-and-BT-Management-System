import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { routeApi } from "../../api";

export const addRouteThunk = createAsyncThunk(
  "route/add",
  async (payload, { rejectWithValue }) => {
    try {
      return await routeApi.addRoute({
        source: payload.source,
        destination: payload.destination,
        distanceKm: Number(payload.distanceKm || 0),
        fare: Number(payload.fare),
      });
    } catch (err) {
      return rejectWithValue(err);
    }
  }
);

export const fetchAllRoutesThunk = createAsyncThunk(
  "route/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      return await routeApi.fetchAllRoutes();
    } catch (err) {
      return rejectWithValue(err);
    }
  }
);

export const deleteRouteThunk = createAsyncThunk(
  "route/delete",
  async (routeId, { rejectWithValue }) => {
    try {
      const res = await routeApi.deleteRoute(routeId);
      return { routeId, message: res.message || "Route deleted" };
    } catch (err) {
      return rejectWithValue(err);
    }
  }
);

const routeSlice = createSlice({
  name: "route",
  initialState: {
    routes: [],
    loading: false,
    fetchLoading: false,
    error: null,
    successMessage: null,
  },
  reducers: {
    clearRouteFeedback: (state) => {
      state.error = null;
      state.successMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addRouteThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(addRouteThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.successMessage = "Route published successfully";
        if (action.payload) {
          state.routes.unshift(action.payload);
        }
      })
      .addCase(addRouteThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchAllRoutesThunk.pending, (state) => {
        state.fetchLoading = true;
      })
      .addCase(fetchAllRoutesThunk.fulfilled, (state, action) => {
        state.fetchLoading = false;
        state.routes = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchAllRoutesThunk.rejected, (state, action) => {
        state.fetchLoading = false;
        state.error = action.payload;
      })
      .addCase(deleteRouteThunk.fulfilled, (state, action) => {
        state.routes = state.routes.filter((r) => r.id !== action.payload.routeId);
      });
  },
});

export const { clearRouteFeedback } = routeSlice.actions;
export default routeSlice.reducer;
