import axios from "axios";

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

// Request interceptor: attaches JWT automatically when auth is enabled
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("smartbus_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: unwraps backend envelope & normalizes error payloads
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
      fallbackMessage = "Access denied. Admin privileges required.";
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
