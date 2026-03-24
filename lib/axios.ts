import axios from "axios";

// Set global defaults for all axios instances (helps with consistency)
axios.defaults.withCredentials = true;           // 🔴 Required: sends cookies (session + XSRF)
axios.defaults.xsrfCookieName = "XSRF-TOKEN";   // Sanctum's default CSRF cookie name
axios.defaults.xsrfHeaderName = "X-XSRF-TOKEN"; // Header name Laravel expects

// Disable automatic CSRF token handling for now to prevent mismatches
// axios.defaults.withXSRFToken = true;             // ← Disabled temporarily

/**
 * Main Axios instance for the entire admin frontend
 * - Uses withCredentials for session cookie auth
 * - CSRF handled manually for now
 * - Suitable for ALL requests: login, protected APIs, logout, etc.
 */
const axiosBase = axios.create({
  baseURL: process.env.LARAVEL_URL || "https://admin.guadaye.com",  // Point directly to Laravel
  withCredentials: true,                 // 🔴 Must be true here too (reinforces global setting)
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",  // Add this for consistent JSON requests
  },
});

// Add request interceptor to include token
axiosBase.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('admin_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Temporarily disabled response interceptor to see actual errors
// Optional but very useful: Global response interceptor to handle common errors
// (e.g. 401 → redirect to login, 419 → CSRF issues)
/*
axiosBase.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Unauthenticated → clear any stale state & redirect
      console.warn("401 Unauthenticated - redirecting to login");
      window.location.href = "/login"; // or use your router: router.push('/login')
    }

    if (error.response?.status === 419) {
      console.error("419 CSRF token mismatch – possible session issue");
      // You could auto-re-fetch CSRF here, but usually indicates config problem
    }

    return Promise.reject(error);
  }
);
*/

export default axiosBase;