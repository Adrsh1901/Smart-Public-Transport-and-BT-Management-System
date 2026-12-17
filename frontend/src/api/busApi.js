import axiosClient from "./axiosClient";
import { ENDPOINTS } from "./endpoints";

export const busApi = {
  addBus: (payload) => axiosClient.post(ENDPOINTS.BUSES, payload),

  fetchAllBuses: () => axiosClient.get(ENDPOINTS.BUSES),

  searchBuses: ({ source, destination }) =>
    axiosClient.get(ENDPOINTS.BUS_SEARCH, {
      params: { source, destination },
    }),

  fetchBookedSeats: (busId) =>
    axiosClient.get(ENDPOINTS.BUS_BOOKED_SEATS(busId)),

  deleteBus: (busId) => axiosClient.delete(ENDPOINTS.BUS_DELETE(busId)),
};
