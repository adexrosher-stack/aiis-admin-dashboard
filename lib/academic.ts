import api from "./api";

/* ------------------------------------------
   TYPES (match AcademicController@index)
------------------------------------------ */

export interface AcademicCourse {
  id: string;
  code: string;
  title: string;
  pivot: {
    academic_year: string | null;
    semester: string | null;
    grade: string | null;
     grade_letter: string | null;
  };
}

export interface AcademicResponse {
  courses: AcademicCourse[];
  gpa: number | null;
}

/* ------------------------------------------
   FETCH academic details (READ)
------------------------------------------ */

export async function getAcademicDetails(
  studentId: number
): Promise<{ success: boolean; data: AcademicResponse }> {
  const { data } = await api.get(`/students/${studentId}/courses`);
  return data;
}


/* ------------------------------------------
   MUTATIONS (already correct)
------------------------------------------ */

export async function enrollStudent(
  studentId: number,
  payload: {
    course_ids: string[];
    academic_year: string;
    semester: string;
  }
) {
  const { data } = await api.post(`/students/${studentId}/enroll`, payload);
  return data;
}

export async function unenrollStudent(
  studentId: number,
  courseId: string
) {
  const { data } = await api.post(`/students/${studentId}/unenroll`, {
    course_id: courseId,
  });
  return data;
}
