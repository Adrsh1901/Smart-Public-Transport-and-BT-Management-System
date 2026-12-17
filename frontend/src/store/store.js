import { configureStore } from "@reduxjs/toolkit";
import passengerReducer from "./slices/passengerSlice";
import busReducer from "./slices/busSlice";
import routeReducer from "./slices/routeSlice";
import bookingReducer from "./slices/bookingSlice";

export const store = configureStore({
  reducer: {
    passenger: passengerReducer,
    bus: busReducer,
    route: routeReducer,
    booking: bookingReducer,
  },
});
