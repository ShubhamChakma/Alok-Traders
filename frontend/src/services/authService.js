import api from "./api";

export const authService = {
  login: async (credentials) =>
    (await api.post("/auth/login", credentials)).data,

  getProfile: async () =>
    (await api.get("/auth/me")).data.admin,
};