import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const sendMessage = async (message, conversation = []) => {
  try {
    const response = await api.post("/api/chat", {
      message,
      conversation,
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || "Failed to send message");
  }
};

export default api;
