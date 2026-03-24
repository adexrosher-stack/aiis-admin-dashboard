import axios, { AxiosError } from "axios";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://admin.guadaye.com/api";

/* ------------------------------------------------------
 *  Types
 * ------------------------------------------------------ */

export interface Department {
  id: string;
  name: string;
  description?: string | null;
  head_of_department?: string | null;
  established?: string | null;
  number_of_courses?: number;
  number_of_faculty?: number;
  number_of_students?: number;
  created_at?: string;
  updated_at?: string;
}

export interface Pagination {
  total: number;
  per_page: number;
  current_page: number;
  last_page: number;
  next_page_url?: string | null;
  prev_page_url?: string | null;
}

export interface DepartmentListResponse {
  departments: Department[];
  pagination: Pagination;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  errors?: Record<string, unknown> | null;
}

/* ------------------------------------------------------
 *  Utility: handleAxiosError
 * ------------------------------------------------------ */

function handleAxiosError<T>(
  error: unknown,
  defaultMessage: string
): ApiResponse<T> {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<ApiResponse<T>>;
    return (
      axiosError.response?.data ?? {
        success: false,
        message: defaultMessage,
      }
    );
  }
  return { success: false, message: defaultMessage };
}

/* ------------------------------------------------------
 *  API Calls
 * ------------------------------------------------------ */

/**
 * 🟢 Get all departments (Laravel paginator shape)
 */
export async function getDepartments(
  page = 1,
  search = ""
): Promise<ApiResponse<DepartmentListResponse>> {
  try {
    const response = await axios.get(`${API_URL}/departments`, {
      params: { page, search },
    });

    const raw = response.data;

    const data: DepartmentListResponse = {
      departments: raw.data ?? [],
      pagination: {
        total: raw.total ?? 0,
        per_page: raw.per_page ?? 10,
        current_page: raw.current_page ?? 1,
        last_page: raw.last_page ?? 1,
        next_page_url: raw.next_page_url ?? null,
        prev_page_url: raw.prev_page_url ?? null,
      },
    };

    return {
      success: true,
      message: "Departments fetched successfully",
      data,
      errors: null,
    };
  } catch (error) {
    return handleAxiosError<DepartmentListResponse>(
      error,
      "Failed to fetch departments"
    );
  }
}

/**
 * 📘 Get a single department
 */
export async function getDepartmentById(
  id: string
): Promise<ApiResponse<Department>> {
  try {
    const response = await axios.get(`${API_URL}/departments/${id}`);
    return {
      success: true,
      message: "Department fetched successfully",
      data: response.data,
    };
  } catch (error) {
    return handleAxiosError<Department>(error, "Failed to fetch department");
  }
}

/**
 * 🟢 Create department
 */
export async function createDepartment(
  payload: Partial<Department>
): Promise<ApiResponse<Department>> {
  try {
    const response = await axios.post(`${API_URL}/departments`, payload);
    return {
      success: true,
      message: "Department created successfully",
      data: response.data,
    };
  } catch (error) {
    return handleAxiosError<Department>(error, "Failed to create department");
  }
}

/**
 * ✏️ Update department
 */
export async function updateDepartment(
  id: string,
  payload: Partial<Department>
): Promise<ApiResponse<Department>> {
  try {
    const response = await axios.put(`${API_URL}/departments/${id}`, payload);
    return {
      success: true,
      message: "Department updated successfully",
      data: response.data,
    };
  } catch (error) {
    return handleAxiosError<Department>(error, "Failed to update department");
  }
}

/**
 * 🔴 Delete department
 */
export async function deleteDepartment(
  id: string
): Promise<ApiResponse<null>> {
  try {
    await axios.delete(`${API_URL}/departments/${id}`);
    return {
      success: true,
      message: "Department deleted successfully",
    };
  } catch (error) {
    return handleAxiosError<null>(error, "Failed to delete department");
  }
}

/**
 * 👤 Get distinct department heads
 */
export async function getDepartmentHeads(): Promise<ApiResponse<string[]>> {
  try {
    const response = await axios.get(`${API_URL}/departments/heads`);
    return {
      success: true,
      message: "Heads fetched successfully",
      data: response.data,
    };
  } catch (error) {
    return handleAxiosError<string[]>(
      error,
      "Failed to fetch department heads"
    );
  }
}
