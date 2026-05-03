import api from "./client";

export const getMessages = (caseId) =>
  api.get(`/api/chat/${caseId}`).then((r) => r.data);

export const sendMessage = (payload) =>
  api.post("/api/chat/send", payload).then((r) => r.data);
