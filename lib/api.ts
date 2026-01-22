import axios from "axios";

/**
 * Axios instance for all API requests.
 * Session-based authentication support
 */
const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api",

  //withCredentials: true,

  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

/* ---------------- Dashboard Endpoints ---------------- */

export const getDashboardSummary = async () => {
  const res = await api.get("/dashboard/summary");
  return res.data.data || {};
};

export const getDashboardCharts = async () => {
  const res = await api.get("/dashboard/charts");
  return res.data.data || {};
};

export const getDashboardRecent = async () => {
  const res = await api.get("/dashboard/recent");
  return res.data.data || {};
};
export const setAuthToken = (token: string | null) => {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
};

export default api;
