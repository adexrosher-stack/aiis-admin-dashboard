import axiosBase from "@/lib/axios";

export const initCsrf = async () => {
  await axiosBase.get("/sanctum/csrf-cookie");
};