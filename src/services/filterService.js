import api from "../api/client";

export const filterByDay = (uid, date) =>
  api.get(`/filter/day/${uid}/${date}`);

export const filterByWeek = (uid, startDate) =>
  api.get(`/filter/week/${uid}/${startDate}`);

export const filterByMonth = (uid, month) =>
  api.get(`/filter/month/${uid}/${month}`);
