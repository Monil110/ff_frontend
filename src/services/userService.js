import api from "../api/client";

export const register = (data) => api.post("/user/register", data);

export const getByUid = (uid) => api.get(`/user/${uid}`);

export const update = (uid, data) => api.put(`/user/update/${uid}`, data);

export const remove = (uid) => api.delete(`/user/delete/${uid}`);
