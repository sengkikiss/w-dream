import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

console.log("🔌 API Configuration:");
console.log(`   Base URL: ${API_URL}`);

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    console.log(`📤 ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error("❌ Request setup error:", error);
    return Promise.reject(error);
  },
);

// Handle response errors
api.interceptors.response.use(
  (response) => {
    console.log(`✅ ${response.status} ${response.statusText}`);
    return response;
  },
  (error) => {
    if (error.code === "ECONNABORTED") {
      console.error("❌ Request timeout - Server not responding");
      return Promise.reject(
        new Error(
          "Request timeout. Please check if backend server is running.",
        ),
      );
    }

    if (!error.response) {
      console.error("❌ Network error:", error.message);
      return Promise.reject(
        new Error(
          "Network error. Please check if backend server is running at " +
            API_URL,
        ),
      );
    }

    const { status, data } = error.response;
    console.error(`❌ ${status} Error:`, data);

    if (status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }

    const errorMessage = data?.message || error.message || "An error occurred";
    return Promise.reject(new Error(errorMessage));
  },
);

export default api;
