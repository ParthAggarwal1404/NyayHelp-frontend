import api from "./client";

export const createCase = (payload) =>
  api.post("/api/cases/create", payload).then((r) => r.data);

export const getCasesForLawyer = (category, location) =>
  api
    .get("/api/cases/lawyer", { params: { category, location } })
    .then((r) => r.data);

export const getAcceptedCases = (lawyerId) =>
  api.get("/api/cases/lawyer/accepted", { params: { lawyerId } }).then((r) => r.data);

export const getClientCases = (clientId) =>
  api.get("/api/cases/client", { params: { clientId } }).then((r) => r.data);

export const acceptCase = (id, lawyerId) =>
  api.put(`/api/cases/${id}/accept`, null, { params: { lawyerId } }).then((r) => r.data);

export const rejectCase = (id) =>
  api.put(`/api/cases/${id}/reject`).then((r) => r.data);

export const applyForCase = (id, lawyerId) =>
  api.post(`/api/cases/${id}/apply`, null, { params: { lawyerId } }).then((r) => r.data);

export const getApplications = (id) =>
  api.get(`/api/cases/${id}/applications`).then((r) => r.data);

export const selectLawyer = (id, lawyerId) =>
  api.put(`/api/cases/${id}/select`, null, { params: { lawyerId } }).then((r) => r.data);

export const getCaseById = (id) =>
  api.get(`/api/cases/${id}`).then((r) => r.data);
