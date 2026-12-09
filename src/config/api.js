import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://e-commerce-api-3wara.vercel.app",
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const status = error?.response?.status;
    const message =
      error?.response?.data?.message || error?.message || "Something went wrong";

    if (status === 401) {
      localStorage.removeItem("token");
      if (typeof window !== "undefined" && window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }

    return Promise.reject({ message, status, data: error?.response?.data, isAxiosError: true });
  }
);

export default api;