import api from "../api/client";

export const getDailySummary = (uid, date) =>
  api.get(`/summary/${uid}/${date}`);
