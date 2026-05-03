import api from "./client";

export const getProfileByAuthId = (authId) =>
  api.get(`/api/users/by-auth/${authId}`).then((r) => r.data);
