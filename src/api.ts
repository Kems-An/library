import axios from "axios";

// Create an axios instance for API calls
const api = axios.create({
  baseURL: "http://localhost:8000", // your FastAPI backend
  headers: {
    "Content-Type": "application/json",
  },
});

// Add interceptor to include token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token"); // get token from local storage
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`; // attach token
  }
  return config;
});

export default api;
