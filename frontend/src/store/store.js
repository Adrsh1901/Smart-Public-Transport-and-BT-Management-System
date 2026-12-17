import { configureStore } from "@reduxjs/toolkit";
import passengerReducer from "./slices/passengerSlice";
import adminReducer from "./slices/adminSlice";
import busReducer from "./slices/busSlice";
import routeReducer from "./slices/routeSlice";
import bookingReducer from "./slices/bookingSlice";

export const store = configureStore({
  reducer: {
    passenger: passengerReducer,
    admin: adminReducer,
    bus: busReducer,
    route: routeReducer,
    booking: bookingReducer,
  },
});
