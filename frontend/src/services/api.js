import axios from "axios";

const api = axios.create({
  baseURL:
    process.env.NEXT_PUBLIC_API_URL ||
    "https://task-pilot-zav6-psbndisxr-night-dff1.vercel.app",
});

export const uploadPDF = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await api.post("/api/research/upload", formData);
  return response.data;
};

export const askPDFQuestion = async (file, question) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("question", question);

  const response = await api.post("/api/research/ask", formData);
  return response.data;
};

export default api;
