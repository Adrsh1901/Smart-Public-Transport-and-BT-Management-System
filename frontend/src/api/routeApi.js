import axiosClient from "./axiosClient";
import { ENDPOINTS } from "./endpoints";

export const routeApi = {
  // POST /api/routes
  addRoute: (payload) => axiosClient.post(ENDPOINTS.ROUTES, payload),
};
