import api from "../api/client";

export const addDiet = (data) => api.post("/diet/add", data);

export const listByUid = (uid) => api.get(`/diet/${uid}`);

export const updateDiet = (id, data) =>
  api.put(`/diet/update/${id}`, data);

export const deleteDiet = (id) =>
  api.delete(`/diet/delete/${id}`);
