import axios, { AxiosResponse } from "axios";

const API_BASE: string =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";

/* -------------------- Types -------------------- */

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
}

interface CourseLecturer {
  id: number;
  name: string;
  email: string;
  pivot?: {
    academic_year?: string;
    semester?: string;
  };
}

/* -------------------- Functions -------------------- */

/**
 * 🔹 Get all lecturers for a specific course
 */
export async function getCourseLecturers(
  courseId: number | string
): Promise<ApiResponse<{ lecturers: CourseLecturer[] }>> {
  try {
    const res: AxiosResponse<ApiResponse<{ lecturers: CourseLecturer[] }>> =
      await axios.get(`${API_BASE}/courses/${courseId}/lecturers`);

    return res.data;
  } catch (error) {
    let message = "Failed to load course lecturers";
    if (error instanceof Error) message = error.message;
    return { success: false, message };
  }
}

/**
 * 🔹 Get all courses assigned to a lecturer
 */
export async function getLecturerCourses(
  lecturerId: number | string
): Promise<ApiResponse<{ courses: unknown[] }>> {
  try {
    const res: AxiosResponse<ApiResponse<{ courses: unknown[] }>> =
      await axios.get(`${API_BASE}/lecturers/${lecturerId}/courses`);

    return res.data;
  } catch (error) {
    let message = "Failed to load lecturer courses";
    if (error instanceof Error) message = error.message;
    return { success: false, message };
  }
}

/**
 * 🔹 Assign one or multiple lecturers to a course for a semester
 */
export async function assignLecturersToCourse(
  courseId: number | string,
  lecturerIds: number[],
  academicYear: string,
  semester: string
): Promise<ApiResponse<null>> {
  try {
    const res: AxiosResponse<ApiResponse<null>> = await axios.post(
      `${API_BASE}/courses/${courseId}/assign-lecturers`,
      {
        lecturer_ids: lecturerIds,
        academic_year: academicYear,
        semester,
      }
    );
    return res.data;
  } catch (error) {
    let message = "Failed to assign lecturers";
    if (error instanceof Error) message = error.message;
    return { success: false, message };
  }
}

/**
 * 🔹 Set a default lecturer for a course
 */
export async function setDefaultLecturer(
  courseId: number | string,
  lecturerId: number
): Promise<ApiResponse<null>> {
  try {
    const res: AxiosResponse<ApiResponse<null>> = await axios.post(
      `${API_BASE}/courses/${courseId}/set-default-lecturer`,
      { lecturer_id: lecturerId }
    );
    return res.data;
  } catch (error) {
    let message = "Failed to set default lecturer";
    if (error instanceof Error) message = error.message;
    return { success: false, message };
  }
}
