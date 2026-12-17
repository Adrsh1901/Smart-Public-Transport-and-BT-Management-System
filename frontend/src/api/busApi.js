import axiosClient from "./axiosClient";
import { ENDPOINTS } from "./endpoints";

export const busApi = {
  // POST /api/buses
  addBus: (payload) => axiosClient.post(ENDPOINTS.BUSES, payload),

  // GET /api/buses/search?source=...&destination=...&date=...
  searchBuses: ({ source, destination, date }) =>
    axiosClient.get(ENDPOINTS.BUS_SEARCH, {
      params: { source, destination, date },
    }),
};
