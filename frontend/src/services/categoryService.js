import api from "./api";

export const categoryService = {
  getAll: async () =>
    (await api.get("/categories")).data.data,

  getAdmin: async () =>
    (await api.get("/categories/admin")).data.data,

  create: async (data) =>
    (await api.post("/categories", data)).data.data,

  update: async (id, data) =>
    (await api.put(`/categories/${id}`, data)).data.data,

  remove: async (id) =>
    (await api.delete(`/categories/${id}`)).data,

  getSubcategories: async () =>
    (await api.get("/subcategories")).data.data,

  getAdminSubcategories: async () =>
    (await api.get("/subcategories/admin")).data.data,

  createSubcategory: async (data) =>
    (await api.post("/subcategories", data)).data.data,

  updateSubcategory: async (id, data) =>
    (await api.put(`/subcategories/${id}`, data))
      .data.data,

  removeSubcategory: async (id) =>
    (await api.delete(`/subcategories/${id}`)).data,
};