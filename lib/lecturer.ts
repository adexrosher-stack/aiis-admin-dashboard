import api from "./api";

const API_URL = ""; // Base URL is already configured in api.ts

export interface Lecturer {
  id: number;
  name: string;
  email: string;
  phone?: string;
  department?: string;
  faculty?: string;
  status: "Active" | "On Leave" | "Retired";
  hired_date?: string;
  address?: string;
}

export interface Pagination {
  total: number;
  per_page: number;
  current_page: number;
  last_page: number;
}

export interface LecturerResponse {
  lecturers: Lecturer[];
  pagination: Pagination;
}

/* ----------------------- API METHODS ----------------------- */

export async function getLecturers(page = 1, search = "") {
  const { data } = await api.get(`/lecturers`, {
    params: { page, search },
  });
  return data;
}

/**
 * ➕ Add new lecturer
 */
export async function addLecturer(payload: Partial<Lecturer>) {
  const { data } = await api.post(`/lecturers`, payload);
  return data;
}

/**
 * ✏️ Update lecturer details
 */
export async function updateLecturer(id: number, payload: Partial<Lecturer>) {
  const { data } = await api.patch(`/lecturers/${id}`, payload);
  return data;
}

/**
 * ❌ Delete lecturer
 */
export async function deleteLecturer(id: number) {
  const { data } = await api.delete(`/lecturers/${id}`);
  return data;
}
