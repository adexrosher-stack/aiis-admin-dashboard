import axiosBase from "./axios";

export async function login(email: string, password: string) {
  // 🔴 REQUIRED for Sanctum
  await axiosBase.get("/sanctum/csrf-cookie");

  // login request
  return axiosBase.post("/login", {
    email,
    password,
  });
}

export async function logout() {
  return axiosBase.post("/logout");
}
