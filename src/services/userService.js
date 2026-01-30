import api from "./api";

export const userService = {
  getCurrentUser: async () => {
    const res = await api.get("/auth/me");
    return res.data.user || res.data;
  },

  getUserById: async (id) => {
    const res = await api.get(`/users/${id}`);
    return res.data;
  },
};
