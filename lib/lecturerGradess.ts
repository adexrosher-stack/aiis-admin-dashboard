import axios from "axios";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

export async function getLecturerCourses(lecturerId: number) {
  const res = await axios.get(`${API_BASE}/grades/lecturer/${lecturerId}/courses`);
  return res.data;
}

export async function getCourseStudents(courseId: string) {
  const res = await axios.get(`${API_BASE}/grades/courses/${courseId}/students`);
  return res.data;
}

export async function assignGrade(
  lecturerId: number,
  courseId: string,
  studentId: number,
  grade: string
) {
  const res = await axios.post(`${API_BASE}/grades`, {
    lecturer_id: lecturerId,
    course_id: courseId,
    student_id: studentId,
    grade,
  });
  return res.data;
}
