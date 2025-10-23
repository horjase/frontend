import api from "./api";

export const createSignature = (data: any, token: string) =>
  api.post("/signatures/create", data, { headers: { Authorization: `Bearer ${token}` }});

export const signDocument = (id: string, data: any, token: string) =>
  api.post(`/signatures/${id}/sign`, data, { headers: { Authorization: `Bearer ${token}` }});

export const getAllSignatures = (token: string) =>
  api.get("/signatures", { headers: { Authorization: `Bearer ${token}` }});
