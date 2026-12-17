import axiosClient from "./axiosClient";
import { ENDPOINTS } from "./endpoints";

export const passengerApi = {
  registerPassenger: (payload) =>
    axiosClient.post(ENDPOINTS.PASSENGER_REGISTER, payload),

  loginPassenger: (payload) =>
    axiosClient.post(ENDPOINTS.PASSENGER_LOGIN, payload),
};
