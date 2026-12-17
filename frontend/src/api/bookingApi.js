import axiosClient from "./axiosClient";
import { ENDPOINTS } from "./endpoints";

export const bookingApi = {
  createBooking: (payload) => axiosClient.post(ENDPOINTS.BOOKINGS, payload),

  cancelBooking: (bookingId) =>
    axiosClient.delete(ENDPOINTS.CANCEL_BOOKING(bookingId)),

  fetchAllBookings: () => axiosClient.get(ENDPOINTS.BOOKINGS),

  fetchMyBookings: () => axiosClient.get(ENDPOINTS.MY_BOOKINGS),
};
