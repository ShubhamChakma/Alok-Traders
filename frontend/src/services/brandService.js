import api from "./api";

export const brandService = {
  getAll: async () =>
    (await api.get("/brands")).data.data,

  create: async (data) =>
    (await api.post("/brands", data)).data.data,

  update: async (id, data) =>
    (await api.put(`/brands/${id}`, data)).data.data,

  remove: async (id) =>
    (await api.delete(`/brands/${id}`)).data,
};