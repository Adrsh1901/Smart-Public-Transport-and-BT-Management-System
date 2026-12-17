import axios from "axios";

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

const isAdminRequest = (config) => {
  const url = config.url || "";
  const method = (config.method || "get").toLowerCase();

  if (url.startsWith("/admin/") && !url.startsWith("/admin/login")) return true;
  if (url === "/bookings" && method === "get") return true;
  if ((url.startsWith("/buses") || url.startsWith("/routes")) && (method === "post" || method === "delete")) {
    return true;
  }
  return false;
};

axiosClient.interceptors.request.use(
  (config) => {
    const adminToken = localStorage.getItem("smartbus_admin_token");
    const passengerToken = localStorage.getItem("smartbus_passenger_token");

    const token = isAdminRequest(config)
      ? adminToken
      : passengerToken || adminToken;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const status = error.response?.status || 500;
    const serverMessage = error.response?.data?.message;

    let fallbackMessage = "Something went wrong. Please try again.";
    if (!error.response) {
      fallbackMessage =
        "Unable to connect to server. Ensure backend is running.";
    } else if (status === 401) {
      fallbackMessage = "Unauthorized access. Please log in.";
    } else if (status === 403) {
      fallbackMessage = "Access denied. Insufficient permissions.";
    }

    return Promise.reject({
      status,
      success: false,
      message: serverMessage || fallbackMessage,
      data: null,
    });
  }
);

export default axiosClient;
