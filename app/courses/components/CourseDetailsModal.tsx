"use client";

import { Dialog } from "@headlessui/react";
import { useEffect, useState } from "react";
import { getCourseLecturers } from "@/lib/lecturerCourse";
import { Course } from "@/lib/course";
import AssignLecturerModal from "./AssignLecturerModal";
import type { JSX } from "react";
import { Loader2, User, Plus } from "lucide-react";
import toast from "react-hot-toast";

/* -------------------------------------------------------
   🔹 Local Types
------------------------------------------------------- */
interface CourseDetailsModalProps {
  open: boolean;
  onClose: () => void;
  course: Course | null;
  onEdit: () => void;
  setIsAssignOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

interface CourseLecturerPivot {
  academic_year?: string;
  semester?: string;
}

interface CourseLecturer {
  id: number;
  name: string;
  email: string;
  pivot?: CourseLecturerPivot;
}

/* -------------------------------------------------------
   🔹 Component
------------------------------------------------------- */
export default function CourseDetailsModal({
  open,
  onClose,
  course,
  onEdit,
   setIsAssignOpen,
}: CourseDetailsModalProps) {
  const [activeTab, setActiveTab] = useState<
    "general" | "syllabus" | "students" | "lecturers"
  >("general");

  const [lecturers, setLecturers] = useState<CourseLecturer[]>([]);
  const [loadingLecturers, setLoadingLecturers] = useState<boolean>(false);



  useEffect(() => {
    if (open && course?.id) {
      void fetchLecturers(course.id);
    }
  }, [open, course?.id]);

  async function fetchLecturers(courseId: string | number): Promise<void> {
    try {
      setLoadingLecturers(true);
      const res = await getCourseLecturers(courseId);
      if (res.success && res.data?.lecturers) {
        setLecturers(res.data.lecturers);
      } else {
        setLecturers([]);
      }
    } catch (error) {
      toast.error("Failed to load lecturers for this course");
    } finally {
      setLoadingLecturers(false);
    }
  }

  if (!open || !course) return null;

  return (
    <Dialog open={open} onClose={onClose} className="relative z-50">
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/40" aria-hidden="true" />

      {/* Modal Panel */}
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="w-full max-w-2xl bg-white rounded-lg shadow-lg p-6 space-y-5">
          {/* Header */}
          <div>
            <Dialog.Title className="text-lg font-semibold text-gray-800">
              Course Details
            </Dialog.Title>
            <p className="text-sm text-gray-500">
              Comprehensive information about this course.
            </p>
          </div>

          {/* Title and Status */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              {course.title}
            </h2>
            <div className="flex flex-wrap items-center gap-2 mt-1 text-sm">
              <span
                className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  course.status === "active"
                    ? "bg-green-100 text-green-700"
                    : course.status === "ongoing"
                    ? "bg-yellow-100 text-yellow-700"
                    : course.status === "completed"
                    ? "bg-blue-100 text-blue-700"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                {course.status}
              </span>
              <span className="text-gray-500">Code: {course.code}</span>
              <span className="text-gray-400">|</span>
              <span className="text-gray-500">ID: {course.id}</span>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b overflow-x-auto">
            {["general", "syllabus", "students", "lecturers"].map((tab) => (
              <button
                key={tab}
                onClick={() =>
                  setActiveTab(tab as "general" | "syllabus" | "students" | "lecturers")
                }
                className={`px-4 py-2 text-sm font-medium ${
                  activeTab === tab
                    ? "border-b-2 border-blue-600 text-blue-600"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="mt-3 text-sm text-gray-700">
            {/* 🟢 GENERAL TAB */}
            {activeTab === "general" && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Department" value={course.department} />
                  <Field label="Credits" value={course.credits?.toString()} />
                  <Field label="Instructor" value={course.instructor} />
                  <Field label="Term" value={course.term} />
                  <Field
                    label="Enrollment"
                    value={
                      course.students
                        ? `${course.students} students`
                        : "No students"
                    }
                  />
                  <Field label="Year" value={course.year?.toString()} />
                  <Field
                    label="Semester"
                    value={course.semester || course.term || "N/A"}
                  />
                </div>

                <div>
                  <p className="text-gray-500 font-medium mb-1">Description</p>
                  <div className="border rounded-md p-3 bg-gray-50 text-sm text-gray-700">
                    {course.description || "No description provided."}
                  </div>
                </div>
              </div>
            )}

            {/* 🟡 SYLLABUS TAB */}
            {activeTab === "syllabus" && (
              <div className="text-gray-600">
                <p>
                  <strong>Syllabus:</strong> This section can include weekly
                  lessons, assignments, and resources.
                </p>
              </div>
            )}

            {/* 🔵 STUDENTS TAB */}
            {activeTab === "students" && (
              <div>
                <p className="font-medium text-gray-700 mb-2">Enrolled Students</p>
                {course.students_relation &&
                course.students_relation.length > 0 ? (
                  <ul className="divide-y border rounded-md">
                    {course.students_relation.map((s) => (
                      <li
                        key={s.id}
                        className="px-3 py-2 text-sm flex justify-between"
                      >
                        <span>{s.name}</span>
                        {s.email && (
                          <span className="text-gray-500">{s.email}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-500 text-sm">
                    No students enrolled yet.
                  </p>
                )}
              </div>
            )}

            {/* 🧑‍🏫 LECTURERS TAB */}
            {activeTab === "lecturers" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-gray-700">Assigned Lecturers</p>
<button
  onClick={() => {
    onClose();
    setIsAssignOpen?.(true); // ✅ safe optional call
  }}
  className="mt-3 text-blue-600 text-sm hover:underline"
>
  + Assign Lecturer
</button>


                </div>

                {loadingLecturers ? (
                  <div className="flex justify-center py-10 text-gray-500">
                    <Loader2 className="animate-spin mr-2" /> Loading lecturers...
                  </div>
                ) : lecturers.length > 0 ? (
                  <ul className="divide-y border rounded-md">
                    {lecturers.map((l) => (
                      <li
                        key={l.id}
                        className="px-3 py-2 text-sm flex justify-between"
                      >
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-blue-500" />
                          <span className="font-medium">{l.name}</span>
                        </div>
                        <div className="text-gray-500 text-xs text-right">
                          <p>{l.email}</p>
                          {l.pivot?.semester && (
                            <span className="text-blue-600">
                              {l.pivot.semester} • {l.pivot.academic_year}
                            </span>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-500 text-sm">
                    No lecturers assigned yet.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-2 pt-4 border-t">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm border rounded-md hover:bg-gray-100"
            >
              Close
            </button>
            <button
              onClick={() => {
                onEdit();
                onClose();
              }}
              className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Edit Course
            </button>
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}

/* 🔹 Small reusable display field */
function Field({
  label,
  value,
}: {
  label: string;
  value?: string | null;
}): JSX.Element {
  return (
    <div>
      <p className="text-gray-500">{label}</p>
      <p className="font-medium">{value || "N/A"}</p>
    </div>
  );
}
