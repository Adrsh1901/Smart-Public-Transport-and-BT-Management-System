import axiosClient from "./axiosClient";
import { ENDPOINTS } from "./endpoints";

export const routeApi = {
  addRoute: (payload) => axiosClient.post(ENDPOINTS.ROUTES, payload),
  fetchAllRoutes: () => axiosClient.get(ENDPOINTS.ROUTES),
  deleteRoute: (routeId) => axiosClient.delete(ENDPOINTS.ROUTE_DELETE(routeId)),
};
