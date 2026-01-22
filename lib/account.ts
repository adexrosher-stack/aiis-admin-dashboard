import api from "./api";

export interface AdminInfo {
  name: string | null;
  email?: string;
  phone?: string | null;
  role?: string;
  photo_url?: string | null;
}

export const fetchAdminInfo = async (): Promise<AdminInfo> => {
  const res = await api.get("/admin/account");
  return res.data.data;
};

export const updateAdminInfo = async (
  payload: AdminInfo
): Promise<AdminInfo> => {
  const res = await api.post("/admin/account/update", payload);
  return res.data.data;
};

export const updateAdminPhoto = async (
  file: File
): Promise<{ photo_url: string }> => {
  const formData = new FormData();
  formData.append("photo", file);

  const res = await api.post("/admin/account/photo", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data.data;
};
