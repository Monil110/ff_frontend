import api from "../api/client";

export const addSchedule = (data) => api.post("/schedule/add", data);

export const listByUid = (uid) => api.get(`/schedule/${uid}`);

export const updateSchedule = (id, data) =>
  api.put(`/schedule/update/${id}`, data);

export const deleteSchedule = (id) =>
  api.delete(`/schedule/delete/${id}`);
