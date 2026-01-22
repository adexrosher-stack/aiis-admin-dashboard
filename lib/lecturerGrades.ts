import axios, { AxiosResponse } from "axios";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";

/* -----------------------------------------------------------
   🔹 Shared Type Definitions
----------------------------------------------------------- */
export interface GradeHistoryEntry {
  id: number;
  grade_id: number;
  student_id: number;
  course_id: string;
  lecturer_id: number;
  academic_year: string;
  semester: string;
  old_grade: number | null;
  new_grade: number | null;
  old_grade_letter: string | null;
  new_grade_letter: string | null;
  remarks: string | null;
  created_at: string;
  updated_at: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  semester?: string;
  year?: string;
  department?: string;
  credits?: number;
}

export interface LecturerCourse extends Course {
  faculty?: string;
  totalStudents?: number;
}

export interface CoursePivot {
  grade: number | null;          // numeric GPA
  grade_letter: string | null;   // letter grade (A, B+, etc)
  academic_year: string | null;
  semester: string | null;
}


export interface StudentInCourse {
  id: string;
  name: string;
  email: string;
  student_id: string;
  pivot?: CoursePivot; // ✅ made optional to prevent undefined errors
}

/* -----------------------------------------------------------
   🔹 API Call Functions
----------------------------------------------------------- */

/**
 * Get all courses assigned to a lecturer
 */
export async function getLecturerCourses(
  lecturerId: number
): Promise<ApiResponse<{ courses: LecturerCourse[] }>> {
  try {
    const res: AxiosResponse<ApiResponse<{ courses: LecturerCourse[] }>> =
      await axios.get(`${API_BASE}/grades/lecturer/${lecturerId}/courses`); // ✅ fixed to match backend route

    return res.data;
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : "Failed to fetch lecturer courses";
    return { success: false, message };
  }
}

/**
 * Get all students enrolled in a specific course
 */
export async function getCourseStudents(
  courseId: string // ✅ define properly
): Promise<ApiResponse<{ students: StudentInCourse[] }>> {
  try {
    const res: AxiosResponse<ApiResponse<{ students: StudentInCourse[] }>> =
      await axios.get(`${API_BASE}/grades/courses/${courseId}/students`); // ✅ correct variable

    return res.data;
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to fetch course students";
    return { success: false, message };
  }
}


/**
 * Assign or update a grade for a student (lecturer action)
 */
export async function assignGrade(
  lecturerId: number,
  courseCode: string,
  studentId: string,
  grade: string,
  academic_year: string,
  semester: string
): Promise<ApiResponse<null>> {
  try {
    const res: AxiosResponse<ApiResponse<null>> = await axios.post(
      `${API_BASE}/grades/lecturer/${lecturerId}/courses/${courseCode}/students/${studentId}/assign-grade`,
      {
        grade,
        academic_year,
        semester,
      }
    );
    return res.data;
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to assign grade";
    return { success: false, message };
  }
}


/**
 * Update a grade for a student (admin/student endpoint)
 */
export async function updateGrade(
  studentId: string,
  courseCode: string,
  grade: string
): Promise<ApiResponse<null>> {
  try {
    const res: AxiosResponse<ApiResponse<null>> = await axios.post(
      `${API_BASE}/students/${studentId}/update-grade`,
      { course_code: courseCode, grade } // ✅ backend likely uses code not id
    );
    return res.data;
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to update grade";
    return { success: false, message };
  }
}
export async function getGradeHistory(
  studentId: string | number,
  courseId: string
): Promise<ApiResponse<GradeHistoryEntry[]>> {
  try {
    const res: AxiosResponse<ApiResponse<GradeHistoryEntry[]>> =
      await axios.get(
        `${API_BASE}/grades/history/${studentId}/course/${courseId}`
      );

    return res.data;
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : "Failed to load grade history";

    return { success: false, message };
  }
}
