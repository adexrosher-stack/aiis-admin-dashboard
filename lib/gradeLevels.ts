import api from "./api";

export type GradeLevel = {
  id?: number;
  letter: string;
  min_score: number;
  max_score: number;
  gpa: number;
  description?: string | null;
  sort_order?: number;
  created_at?: string;
  updated_at?: string;
};

export const getGradeLevels = async (): Promise<{ success: boolean; data: GradeLevel[] }> => {
  const res = await api.get("/grade-levels");
  return res.data;
};

export const createGradeLevel = async (payload: Partial<GradeLevel>) => {
  const res = await api.post("/grade-levels", payload);
  return res.data;
};

export const updateGradeLevel = async (id: number, payload: Partial<GradeLevel>) => {
  const res = await api.put(`/grade-levels/${id}`, payload);
  return res.data;
};

export const deleteGradeLevel = async (id: number) => {
  const res = await api.delete(`/grade-levels/${id}`);
  return res.data;
};
