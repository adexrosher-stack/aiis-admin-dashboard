import axios from "axios";

axios.defaults.withCredentials = true;

// ✅ REQUIRED FOR SANCTUM
axios.defaults.xsrfCookieName = "XSRF-TOKEN";
axios.defaults.xsrfHeaderName = "X-XSRF-TOKEN";


/**
 * Axios instance for auth & sanctum
 */
const axiosBase = axios.create({
  baseURL: "http://127.0.0.1:8000",
  withCredentials: true, // 🔴 REQUIRED
  headers: {
    Accept: "application/json",
  },
});

export default axiosBase;



