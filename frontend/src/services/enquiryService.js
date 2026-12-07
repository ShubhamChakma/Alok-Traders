import api from "./api";

export const enquiryService = {
  create: async (data) =>
    (await api.post("/enquiries", data)).data,

  getAll: async (params = {}) =>
    (await api.get("/enquiries", { params })).data.data,

  update: async (id, data) =>
    (await api.put(`/enquiries/${id}`, data)).data.data,

  remove: async (id) =>
    (await api.delete(`/enquiries/${id}`)).data,
};