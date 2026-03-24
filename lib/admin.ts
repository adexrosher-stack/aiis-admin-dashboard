import axiosBase from "./api"; // Import the customized Axios instance with CSRF and session config

/* =======================
   Types
======================= */
export interface ApiResponse<T> {
  success: boolean;
  data: T;
}

export interface AdminUser {
  id: number;
  name: string;
  email: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

/**
 * Get CSRF token for XSRF cookie and session cookies.
 * This is required for making authenticated requests.
 */
export const getCsrfCookie = async (): Promise<void> => {
  await axiosBase.get("/sanctum/csrf-cookie"); // Use the `axiosBase` instance here
};

/**
 * Admin login using email and password - calls Laravel directly
 */
export const adminLogin = async (credentials: { email: string; password: string }) => {
  // Skip CSRF for login - Laravel will handle session automatically
  const res = await axiosBase.post("/login", credentials);
  const { token, admin } = res.data;
  
  // Store token in localStorage
  if (token) {
    localStorage.setItem('admin_token', token);
  }
  
  return { admin };
};

/**
 * Admin logout - calls Laravel directly
 */
export const adminLogout = async (): Promise<void> => {
  await axiosBase.post("/logout"); // Call Laravel directly
  // Clear token from localStorage
  localStorage.removeItem('admin_token');
  // Optional: Handle redirection after logout, e.g., window.location.href = "/login"
};

/**
 * Get the current logged-in admin user - calls Laravel directly
 */
export const getCurrentAdmin = async (): Promise<any> => {
  const res = await axiosBase.get("/admin/account"); // Call Laravel directly
  return res.data.data;
};

/**
 * Request password reset link
 */
export const forgotPassword = async (email: string): Promise<void> => {
  await getCsrfCookie(); // Get CSRF token before making POST request
  await axiosBase.post("/forgot-password", { email }); // Using the `axiosBase` instance here
};

/**
 * Reset the admin password
 */
export const resetPassword = async (data: {
  token: string;
  email: string;
  password: string;
  password_confirmation: string;
}): Promise<any> => {
  await getCsrfCookie(); // Get CSRF token before making POST request
  return axiosBase.post("/reset-password", data); // Using the `axiosBase` instance here
};