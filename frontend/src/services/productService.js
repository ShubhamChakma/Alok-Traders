import api from "./api";

export const productService = {
  getAll: async (params = {}) =>
    (await api.get("/products", { params })).data,

  getAdmin: async () =>
    (await api.get("/products/admin")).data.data,

  getBySlug: async (slug) =>
    (await api.get(
      `/products/${encodeURIComponent(slug)}`
    )).data.data,

  create: async (data) =>
    (await api.post("/products", data)).data.data,

  update: async (id, data) =>
    (await api.put(`/products/${id}`, data)).data.data,

  remove: async (id) =>
    (await api.delete(`/products/${id}`)).data,

  uploadImage: async (file) => {
    const form = new FormData();

    form.append("image", file);

    return (await api.post("/products/upload", form))
      .data.data;
  },
};