import axiosClient from "./axiosClient";
import { ENDPOINTS } from "./endpoints";

export const bookingApi = {
  // POST /api/bookings
  createBooking: (payload) => axiosClient.post(ENDPOINTS.BOOKINGS, payload),

  // DELETE /api/bookings/{id}
  cancelBooking: (bookingId) =>
    axiosClient.delete(ENDPOINTS.CANCEL_BOOKING(bookingId)),

  // GET /api/bookings
  fetchAllBookings: () => axiosClient.get(ENDPOINTS.BOOKINGS),
};
