"use client";

import { Dialog } from "@headlessui/react";
import { useState, useEffect, FormEvent } from "react";
import toast from "react-hot-toast";
import { enrollStudent } from "@/lib/academic";
import { getCourses, Course } from "@/lib/course";

interface FormData {
  course_ids: string[]; // ✅ multiple courses
  academic_year: string;
  semester: string;
}

interface EnrollCourseModalProps {
  studentId: number;
  open: boolean;
  onClose: () => void;
}

export default function EnrollCourseModal({
  studentId,
  open,
  onClose,
}: EnrollCourseModalProps) {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loadingCourses, setLoadingCourses] = useState(false);
  const [form, setForm] = useState<FormData>({
    course_ids: [],
    academic_year: "2024/2025",
    semester: "Semester 1",
  });

  useEffect(() => {
    if (!open) return;

    const fetchCourses = async () => {
      setLoadingCourses(true);
      try {
        const res = await getCourses(1, "");
        if (res.success && res.data?.courses) {
          setCourses(res.data.courses);
        } else {
          toast.error(res.message || "Failed to load courses");
        }
      } catch {
        toast.error("Could not load courses");
      } finally {
        setLoadingCourses(false);
      }
    };

    fetchCourses();
  }, [open]);

  const toggleCourse = (id: string) => {
    setForm((prev) => {
      const already = prev.course_ids.includes(id);
      return {
        ...prev,
        course_ids: already
          ? prev.course_ids.filter((c) => c !== id)
          : [...prev.course_ids, id],
      };
    });
  };

  const handleEnroll = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (form.course_ids.length === 0) {
      toast.error("Please select at least one course.");
      return;
    }

    try {
      const res = await enrollStudent(studentId, {
        course_ids: form.course_ids,
        academic_year: form.academic_year,
        semester: form.semester,
      });

      if (res.success) {
        toast.success("Student enrolled successfully!");
        onClose();
      } else {
        toast.error(res.message || "Failed to enroll");
      }
    } catch {
      toast.error("Failed to enroll student");
    }
  };

  return (
    <Dialog open={open} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30" />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md">
          <Dialog.Title className="text-lg font-semibold mb-4">
            Enroll Student in Courses
          </Dialog.Title>

          <form onSubmit={handleEnroll} className="space-y-3">
            <div>
              <label className="block text-sm font-medium mb-2">
                Select Courses
              </label>
              <div className="max-h-60 overflow-y-auto border rounded-md p-2">
                {loadingCourses ? (
                  <p className="text-sm text-gray-500">Loading courses...</p>
                ) : courses.length === 0 ? (
                  <p className="text-sm text-gray-500">No courses available.</p>
                ) : (
                  courses.map((course) => (
                    <label
                      key={course.id}
                      className="flex items-center space-x-2 py-1"
                    >
                      <input
                        type="checkbox"
                        checked={form.course_ids.includes(course.id)}
                        onChange={() => toggleCourse(course.id)}
                      />
                      <span>
                        {course.code} – {course.title}
                      </span>
                    </label>
                  ))
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium">Academic Year</label>
              <input
                type="text"
                value={form.academic_year}
                onChange={(e) =>
                  setForm((f) => ({ ...f, academic_year: e.target.value }))
                }
                className="w-full border rounded-md p-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Semester</label>
              <select
                value={form.semester}
                onChange={(e) =>
                  setForm((f) => ({ ...f, semester: e.target.value }))
                }
                className="w-full border rounded-md p-2"
              >
                <option value="Semester 1">Semester 1</option>
                <option value="Semester 2">Semester 2</option>
              </select>
            </div>

            <div className="flex justify-end pt-4 border-t">
              <button
                type="button"
                onClick={onClose}
                className="border px-3 py-2 rounded-md mr-2"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-md"
              >
                Enroll
              </button>
            </div>
          </form>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}
