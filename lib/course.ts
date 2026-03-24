import axios, { AxiosError } from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://admin.guadaye.com/api";

export interface CourseStudent {
  id: string;
  name: string;
  email?: string;
}

export interface CourseFaculty {
  id: string;
  name: string;
  email: string;
}

export interface CourseDepartment {
  id: string;
  name: string;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  instructor: string;
  semester: string;
  year: string;
  students: number;
  credits: number;
  status: string;
  grade: string;
  start_date: string;
  end_date: string;
  department: string;
  department_id: string;
  faculty_id?: string | null;
  description?: string | null;
  term: string;
  faculty?: CourseFaculty;
  departmentRelation?: CourseDepartment;
  students_relation?: CourseStudent[];
}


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

export interface Pagination {
  total: number;
  per_page: number;
  current_page: number;
  last_page: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  errors?: Record<string, unknown> | null;
}

export interface CourseListResponse {
  courses: Course[];
  pagination: Pagination;
}

/**
 * Safely extract API error messages
 */
function handleAxiosError<T>(error: unknown, defaultMessage: string): ApiResponse<T> {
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

/**
 * 🟢 Get all courses (with pagination + optional search)
 */
export async function getCourses(
  page = 1,
  search = ""
): Promise<ApiResponse<CourseListResponse>> {
  try {
    const response = await axios.get<ApiResponse<CourseListResponse>>(`${API_URL}/courses`, {
      params: { page, search },
    });

    const innerData = response.data.data;

    // ✅ Flatten nested `data` so it matches the ApiResponse<CourseListResponse> type
    return {
      success: response.data.success,
      message: response.data.message,
      data: innerData
        ? {
            courses: innerData.courses || [],
            pagination: innerData.pagination || {
              total: 0,
              per_page: 0,
              current_page: 1,
              last_page: 1,
            },
          }
        : { courses: [], pagination: { total: 0, per_page: 0, current_page: 1, last_page: 1 } },
      errors: response.data.errors || null,
    };
  } catch (error) {
    return handleAxiosError<CourseListResponse>(error, "Failed to fetch courses");
  }
}

/**
 * 📘 Get a single course
 */
export async function getCourseById(id: string): Promise<ApiResponse<Course>> {
  try {
    const response = await axios.get<ApiResponse<Course>>(`${API_URL}/courses/${id}`);
    return response.data;
  } catch (error) {
    return handleAxiosError<Course>(error, "Failed to fetch course");
  }
}

/**
 * 🟢 Get grade history for a student in a course
 */
export async function getGradeHistory(
  studentId: number,
  courseId: string
): Promise<ApiResponse<GradeHistoryEntry[]>> {
  try {
    const response = await axios.get<ApiResponse<GradeHistoryEntry[]>>(
      `${API_URL}/grades/history/${courseId}/${studentId}`
    );
    return response.data;
  } catch (error) {
    return handleAxiosError<GradeHistoryEntry[]>(error, "Failed to fetch grade history");
  }
}

/**
 * 🟢 Create a new course
 */
export async function createCourse(payload: Partial<Course>): Promise<ApiResponse<Course>> {
  try {
    const response = await axios.post<ApiResponse<Course>>(`${API_URL}/courses`, payload);
    return response.data;
  } catch (error) {
    return handleAxiosError<Course>(error, "Failed to create course");
  }
}

export async function updateCourse(
  id: string,
  payload: Partial<Course>
): Promise<ApiResponse<Course>> {
  try {
    const response = await axios.patch<ApiResponse<Course>>(`${API_URL}/courses/${id}`, payload);
    return response.data;
  } catch (error) {
    return handleAxiosError<Course>(error, "Failed to update course");
  }
}

/**
 * 🔴 Delete a course
 */
export async function deleteCourse(id: string): Promise<ApiResponse<null>> {
  try {
    const response = await axios.delete<ApiResponse<null>>(`${API_URL}/courses/${id}`);
    return response.data;
  } catch (error) {
    return handleAxiosError<null>(error, "Failed to delete course");
  }
}
