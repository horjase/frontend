import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/v1", // your backend URL
});

// ===== USER AUTH =====
export const registerUser = async (data: any) => {
  return await API.post("/users/register", data);
};

export const loginUser = async (data: any) => {
  return await API.post("/users/login", data);
};

// ===== SIGNATURE (optional for later use) =====
export const uploadSignature = async (file: File) => {
  const formData = new FormData();
  formData.append("file", file);
  return await API.post("/users/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export default API;
