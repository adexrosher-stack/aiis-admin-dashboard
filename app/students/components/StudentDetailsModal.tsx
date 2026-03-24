"use client";

import { useEffect, useState } from "react";
import { X, Mail, Phone, MapPin, Calendar } from "lucide-react";
import { getStudentDetails } from "@/lib/students";
import { getAcademicDetails } from "@/lib/academic";
import type { StudentDetails, StudentCourse } from "@/lib/students";

/* ---------------- GPA Helpers ---------------- */

const GRADE_POINTS: Record<string, number> = {
  "A+": 4.0,
  A: 4.0,
  "A-": 3.7,
  "B+": 3.3,
  B: 3.0,
  "B-": 2.7,
  "C+": 2.3,
  C: 2.0,
  "C-": 1.7,
  D: 1.0,
  F: 0.0,
};

function calculateGPA(courses: StudentCourse[]): number | null {
  const grades = courses
    .map(c => c.grade_letter)
    .filter((g): g is string => !!g && g in GRADE_POINTS);

  if (grades.length === 0) return null;

  const total = grades.reduce((sum, g) => sum + GRADE_POINTS[g], 0);
  return Number((total / grades.length).toFixed(2));
}

/* ---------------- Component ---------------- */

interface Props {
  open: boolean;
  studentId: number;
  onClose: () => void;
  onEdit?: () => void;
}

export default function StudentDetailsModal({
  open,
  studentId,
  onClose,
  onEdit,
}: Props) {
  const [tab, setTab] = useState<"general" | "academic" | "financial">(
    "general"
  );
  const [student, setStudent] = useState<StudentDetails | null>(null);
  const [courses, setCourses] = useState<StudentCourse[]>([]);
  const [gpa, setGpa] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  /* ---------------- Student Details ---------------- */
  useEffect(() => {
    if (!open) return;

    (async () => {
      setLoading(true);
      const res = await getStudentDetails(studentId);
      if (res.success) setStudent(res.data);
      setLoading(false);
    })();
  }, [open, studentId]);

  /* ---------------- Academic Details ---------------- */
  useEffect(() => {
    if (!open || tab !== "academic") return;

    (async () => {
      const res = await getAcademicDetails(studentId);

      if (res.success && res.data) {
        const mappedCourses: StudentCourse[] =
          res.data.courses.map(course => ({
            id: course.id,
            code: course.code,
            title: course.title,
            credits: 0,
            semester: course.pivot.semester ?? "—",
            academic_year: course.pivot.academic_year,
            grade: course.pivot.grade,
            grade_letter: course.pivot.grade_letter,
          }));

        setCourses(mappedCourses);
        setGpa(calculateGPA(mappedCourses));
      }
    })();
  }, [open, studentId]); // Remove 'tab' from dependencies to prevent infinite loop

  if (!open || loading || !student) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="relative w-full max-w-5xl rounded-2xl bg-white/95 p-6 shadow-xl">

        {/* Close X */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-500 hover:text-black"
        >
          <X />
        </button>

        <h2 className="text-xl font-semibold">Student Details</h2>
        <p className="text-sm text-gray-500 mb-6">
          Comprehensive information about the student
        </p>

        <div className="grid grid-cols-12 gap-6">

          {/* Sidebar */}
          <aside className="col-span-4 rounded-xl bg-gray-50 p-5 border">
            <h3 className="text-lg font-semibold">{student.name}</h3>
            <p className="text-sm text-gray-500 mb-4">
              {student.student_id}
            </p>

            <ul className="space-y-3 text-sm text-gray-700">
              <li className="flex items-center gap-2">
                <Mail size={16} /> {student.email}
              </li>
              {student.phone && (
                <li className="flex items-center gap-2">
                  <Phone size={16} /> {student.phone}
                </li>
              )}
              {student.address && (
                <li className="flex items-center gap-2">
                  <MapPin size={16} /> {student.address}
                </li>
              )}
              {student.date_of_birth && (
                <li className="flex items-center gap-2">
                  <Calendar size={16} /> {student.date_of_birth}
                </li>
              )}
            </ul>
          </aside>

          {/* Content */}
          <section className="col-span-8">

            {/* Tabs */}
            <div className="flex gap-2 mb-4">
              <Tab
                label="General"
                active={tab === "general"}
                onClick={() => setTab("general")}
              />
              <Tab
                label="Academic"
                active={tab === "academic"}
                onClick={() => setTab("academic")}
              />
              <Tab
                label="Financial"
                active={tab === "financial"}
                onClick={() => setTab("financial")}
              />
            </div>

            {/* Panel */}
            <div className="rounded-xl bg-gray-50 p-6 min-h-[320px] border">

              {/* GENERAL */}
              {tab === "general" && (
                <div className="grid grid-cols-2 gap-6 text-sm">
                  <Info label="Program" value={student.program} />
                  <Info label="Year" value={student.year} />
                  <Info label="Status" value={student.status} />
                  <Info
                    label="Department"
                    value={student.department ?? "—"}
                  />
                </div>
              )}

              {/* ACADEMIC */}
              {tab === "academic" && (
                <>
                  <div className="flex justify-between mb-4">
                    <h4 className="font-medium">Current Courses</h4>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-500">GPA</span>
                      <span className="text-lg font-bold text-blue-600">
                        {gpa ?? "—"}
                      </span>
                    </div>
                  </div>

                  <table className="w-full text-sm border">
                    <thead className="bg-gray-100 text-left">
                      <tr>
                        <th className="p-2">Code</th>
                        <th className="p-2">Course</th>
                        <th className="p-2">Grade</th>
                      </tr>
                    </thead>
                    <tbody>
                      {courses.map(course => (
                        <tr key={course.id} className="border-t">
                          <td className="p-2">{course.code}</td>
                          <td className="p-2">{course.title}</td>
                          <td className="p-2 font-semibold">
                            {course.grade_letter ?? "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </>
              )}

              {/* FINANCIAL */}
              {tab === "financial" && (
                <div className="grid grid-cols-2 gap-6 text-sm">
                  <Info
                    label="Tuition Paid"
                    value={student.financial?.tuition_paid ?? "—"}
                  />
                  <Info
                    label="Balance"
                    value={student.financial?.balance ?? "—"}
                  />
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border"
          >
            Close
          </button>

          {onEdit && (
            <button
              onClick={onEdit}
              className="px-4 py-2 rounded-lg bg-blue-600 text-white"
            >
              Edit Student
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- UI Helpers ---------------- */

function Tab({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg text-sm font-medium ${
        active
          ? "bg-blue-600 text-white"
          : "bg-gray-200 text-gray-700"
      }`}
    >
      {label}
    </button>
  );
}

function Info({
  label,
  value,
}: {
  label: string;
  value?: string | number | null;
}) {
  return (
    <div>
      <p className="text-xs uppercase text-gray-500">{label}</p>
      <p className="text-sm font-medium">{value ?? "—"}</p>
    </div>
  );
}
