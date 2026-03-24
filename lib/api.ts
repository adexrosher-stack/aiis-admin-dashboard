// lib/axios.ts (or wherever axiosBase lives)
import axios from "axios";

const axiosBase = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "https://admin.guadaye.com/api",
  withCredentials: true,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

// ← Add this interceptor to inject real token dynamically
axiosBase.interceptors.request.use((config) => {
  const token = localStorage.getItem("auth_token"); // ← adjust key if different
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor (keep or improve)
axiosBase.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("auth_token");
//window.location.href = "/login"; // or use next/navigation
    }
    return Promise.reject(err);
  }
);

export default axiosBase;