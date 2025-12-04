import api from "../api/client";

export const getDashboard = (uid) => api.get(`/dashboard/${uid}`);
