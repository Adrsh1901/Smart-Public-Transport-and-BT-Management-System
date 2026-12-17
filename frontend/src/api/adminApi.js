import axiosClient from "./axiosClient";
import { ENDPOINTS } from "./endpoints";

export const adminApi = {
  loginAdmin: (payload) => axiosClient.post(ENDPOINTS.ADMIN_LOGIN, payload),
  fetchStats: () => axiosClient.get(ENDPOINTS.ADMIN_STATS),
  fetchPassengers: () => axiosClient.get(ENDPOINTS.ADMIN_PASSENGERS),
};
