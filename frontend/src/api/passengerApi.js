import axiosClient from "./axiosClient";
import { ENDPOINTS } from "./endpoints";

export const passengerApi = {
  // POST /api/passengers
  registerPassenger: (payload) =>
    axiosClient.post(ENDPOINTS.PASSENGERS, payload),
};
