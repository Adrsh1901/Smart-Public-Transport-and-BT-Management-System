import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { routeApi } from "../../api";

export const addRouteThunk = createAsyncThunk(
  "route/add",
  async (payload, { rejectWithValue }) => {
    try {
      return await routeApi.addRoute({
        ...payload,
        busId: Number(payload.busId),
        fare: Number(payload.fare),
      });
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
        state.successMessage = action.payload.message;
        if (action.payload.data) {
          state.routes.unshift(action.payload.data);
        }
      })
      .addCase(addRouteThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearRouteFeedback } = routeSlice.actions;
export default routeSlice.reducer;
