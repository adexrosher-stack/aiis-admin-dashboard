import api from "@/lib/api";
import type { AxiosError } from "axios";

/* ----------------------------------------------------------
   Shared Types
---------------------------------------------------------- */

export interface GradeHistoryEntry {
  id: number;
  grade_id: number;
  student_id: number;
  course_id: string;
  lecturer_id: number;
  academic_year: string;
  semester: string;
  old_grade: string;
  new_grade: string;
  old_grade_letter: string;
  new_grade_letter: string;
  remarks: string;
  created_at: string;
  updated_at: string;
}

/* ----------------------------------------------------------
   Student Course (Matches Backend show() output)
---------------------------------------------------------- */

export interface StudentCourse {
  id: string;                 
  title: string;
  code: string;
  credits: number;
  semester: string;
  academic_year: string | null;
  grade: string | null;
  grade_letter: string | null;
}

/* ----------------------------------------------------------
   Base Student
---------------------------------------------------------- */

export interface Student {
  id: number;
  student_id?: string | null;
  name: string;
  email: string;
  program: string;
  year: string;
  status: string;
  gpa?: number | null;
  course_id: string;
  emergency_email?: string | null;
  phone?: string | null;
  address?: string | null;
  date_of_birth?: string | null;
  created_at?: string;
  updated_at?: string;
   department?: string | null;
}

/* ----------------------------------------------------------
   Filters + Pagination
---------------------------------------------------------- */

export interface StudentFilters {
  search?: string;
  page?: number;
  per_page?: number;
}

export interface PaginationMeta {
  total: number;
  per_page: number;
  current_page: number;
  last_page: number;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data: T;
}

/* ----------------------------------------------------------
   Student Details (final clean version)
---------------------------------------------------------- */

export interface StudentDetails extends Student {
  nationality?: string | null;
  enrollment_date?: string | null;
  expected_graduation?: string | null;
  academic_standing?: string | null;
  advisor?: { id: number; name: string } | null;

  /** FINAL → Matches backend 100% */
  courses?: StudentCourse[];

  financial?: {
    tuition_paid: number;
    balance: number;
    last_payment_date?: string | null;
  } | null;
}

/* ----------------------------------------------------------
   API CALLS
---------------------------------------------------------- */

export const getAllStudents = async (
  filters?: StudentFilters
): Promise<ApiResponse<{ students: Student[]; pagination?: PaginationMeta }>> => {
  try {
    const res = await api.get("/students", { params: filters });
    return res.data;
  } catch (err) {
    console.error("❌ getAllStudents error:", err);
    throw err;
  }
};

export const getStudents = getAllStudents;

export const getStudentDetails = async (
  id: number
): Promise<ApiResponse<StudentDetails>> => {
  try {
    const res = await api.get(`/students/${id}`);
    return res.data;
  } catch (err) {
    console.error("❌ getStudentDetails error:", err);
    throw err;
  }
};

export const createStudent = async (
  data: Partial<Student>
): Promise<ApiResponse<Student>> => {
  try {
    const res = await api.post("/students", data);
    return res.data;
  } catch (err: unknown) {
    let message = "An unexpected error occurred.";

    const maybeErr = err as AxiosError<{
      message?: string;
      errors?: Record<string, string[]>;
    }>;

    if (maybeErr.response?.data?.errors) {
      message = Object.values(maybeErr.response.data.errors)
        .flat()
        .join(", ");
    } else if (maybeErr.response?.data?.message) {
      message = maybeErr.response.data.message;
    }

    throw new Error(message);
  }
};

export const updateStudent = async (
  id: number,
  data: Partial<Student>
): Promise<ApiResponse<Student>> => {
  try {
    const res = await api.patch(`/students/${id}`, data);
    return res.data;
  } catch (err) {
    console.error("❌ updateStudent error:", err);
    throw err;
  }
};

export const deleteStudent = async (id: number): Promise<ApiResponse> => {
  try {
    const res = await api.delete(`/students/${id}`);
    return {
      success: true,
      message: res.data?.message || "Student deleted successfully",
      data: {},
    };
  } catch (error) {
    const err = error as AxiosError<{ message?: string }>;
    return {
      success: false,
      message:
        err.response?.data?.message ||
        err.message ||
        "Unexpected error deleting student",
      data: {},
    };
  }
};

export const getGradeHistory = async (
  studentId: number,
  courseId: string
): Promise<ApiResponse<{ history: GradeHistoryEntry[] }>> => {
  try {
    const res = await api.get(`/grades/history/${courseId}/${studentId}`);
    return res.data;
  } catch (err) {
    console.error("❌ getGradeHistory error:", err);
    throw err;
  }
};
