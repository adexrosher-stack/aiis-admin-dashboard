import axios from "axios";
import api from "./api";
import { setAuthToken } from "@/lib/api";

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

/* =======================
   CSRF (Sanctum)
======================= */

export const getCsrfCookie = async (): Promise<void> => {
  // IMPORTANT: csrf-cookie is NOT under /api
  await api.get("http://127.0.0.1:8000/sanctum/csrf-cookie");
};

/* =======================
   AUTH (SESSION BASED)
======================= */

export const adminLogin = async (
  payload: LoginPayload
): Promise<AdminUser> => {
  const res = await api.post("/login", payload);

  const token: string = res.data.token;

  localStorage.setItem("admin_token", token);
  setAuthToken(token);

  return res.data.admin as AdminUser;
};



export const adminLogout = async (): Promise<void> => {
  await api.post("/logout"); // → /api/logout ✅
};



export const getCurrentAdmin = async () => {
  const token = localStorage.getItem("admin_token");

  if (!token) {
    throw new Error("NO_TOKEN");
  }

  setAuthToken(token);

  const res = await api.get("/me");
  return res.data.data;
};

// ✅ FORGOT PASSWORD
export const forgotPassword = async (email: string): Promise<void> => {
  await getCsrfCookie();
  await api.post("/forgot-password", { email });
};

export const resetPassword = async (data: {
  token: string;
  email: string;
  password: string;
  password_confirmation: string;
}) => {
  return api.post("/reset-password", data);
};


