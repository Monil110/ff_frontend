import api from "../api/client";

export const addWorkout = (data) => api.post("/workout/add", data);

export const listByUid = (uid) => api.get(`/workout/${uid}`);

export const updateWorkout = (id, data) =>
  api.put(`/workout/update/${id}`, data);

export const deleteWorkout = (id) =>
  api.delete(`/workout/delete/${id}`);
