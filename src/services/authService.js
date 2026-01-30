import api from "./api";

export const authService = {
  register: async (userData) => {
    try {
      const response = await api.post("/auth/register", userData);
      if (response.data.success) {
        return response.data;
      }
      throw new Error(response.data.message || "Registration failed");
    } catch (error) {
      const msg =
        error?.response?.data?.message ||
        error?.message ||
        "Registration failed";
      throw new Error(msg);
    }
  },

  login: async (email, password) => {
    try {
      const response = await api.post("/auth/login", { email, password });
      if (response.data.success) {
        return response.data;
      }
      throw new Error(response.data.message || "Login failed");
    } catch (error) {
      const msg =
        error?.response?.data?.message || error?.message || "Login failed";
      throw new Error(msg);
    }
  },

  logout: () => {
    localStorage.removeItem("token");
  },

  getCurrentUser: async () => {
    try {
      const response = await api.get("/auth/me");
      if (response.data.success) {
        // return user object consistently
        if (response.data.user) return response.data.user;
        // fallback: if server sent fields at root, remove success and return rest
        const { success, ...rest } = response.data;
        return rest;
      }
      throw new Error(response.data.message || "Failed to fetch user");
    } catch (error) {
      const msg =
        error?.response?.data?.message ||
        error?.message ||
        "Failed to fetch user";
      throw new Error(msg);
    }
  },
};
