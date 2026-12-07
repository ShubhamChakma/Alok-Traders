import api from "./api";

export const analyticsService = {
  getStats: async () =>
    (await api.get("/analytics")).data.data,
};