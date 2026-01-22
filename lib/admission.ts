import api from "./api";
import {
  AdmissionListItem,
  AdmissionDetails,
  AdmissionStats,
  AdmissionStatus,
} from "./types/admission";

export const getAdmissions = async (params?: {
  status?: AdmissionStatus;
  program?: string;
  search?: string;
}): Promise<AdmissionListItem[]> => {
  const res = await api.get("/admin/admissions", { params });
  return res.data.data;
};

export const getAdmissionById = async (
  id: number
): Promise<AdmissionDetails> => {
  const res = await api.get(`/admin/admissions/${id}`);
  return res.data.data;
};

export const updateAdmissionStatus = async (
  id: number,
  status: AdmissionStatus
): Promise<void> => {
  await api.post(`/admin/admissions/${id}/status`, { status });
};

export const getAdmissionStats = async (): Promise<AdmissionStats> => {
  const res = await api.get("/admin/admissions/stats");
  return res.data.data;
};
