import api from "./api";

export const registerUser = (data: any) => api.post("/users/register", data);
export const loginUser = (data: any) => api.post("/users/login", data);
export const getAllUsers = (token: string) =>
  api.get("/users", { headers: { Authorization: `Bearer ${token}` }});
export const deleteUser = (id: string, token: string) =>
  api.delete(`/users/${id}`, { headers: { Authorization: `Bearer ${token}` }});
