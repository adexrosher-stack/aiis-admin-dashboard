"use client";

import { Dialog } from "@headlessui/react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { updateCourse } from "@/lib/course";
import { Course } from "@/lib/course"; // ✅ Make sure you have a type/interface for Course

interface EditCourseModalProps {
  open: boolean;
  onClose: () => void;
  course: Course | null;
  onUpdated: () => void;
}

export default function EditCourseModal({
  open,
  onClose,
  course,
  onUpdated,
}: EditCourseModalProps) {
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    code: "",
    title: "",
    department: "",
    credits: "",
    instructor: "",
    status: "",
    term: "",
    students: "",
    description: "",
    semester: "",
    year: "",
    department_id: "",
  });

  const departments = [
    "Biblical Studies",
    "Theology",
    "Church History",
    "Christian Education",
    "Pastoral Ministry",
    "Missiology",
    "Counseling",
  ];

  const statuses = ["active", "ongoing", "completed", "cancelled"];
  const terms = ["Fall 2023", "Spring 2024", "Summer 2024", "Fall 2024"];

  // Prefill form when course changes
  useEffect(() => {
    if (course) {
      setForm({
        code: course.code || "",
        title: course.title || "",
        department: course.department || "",
        credits: String(course.credits || ""),
        instructor: course.instructor || "",
        status: course.status || "",
        term: course.term || "",
        students: String(course.students || ""),
        description: course.description || "",
        semester: course.semester || "",
        year: String(course.year || ""),
        department_id: course.department_id || "",
      });
    }
  }, [course]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    if (name === "credits" && Number(value) > 6) {
      toast.error("Credits cannot exceed 6");
      return;
    }

    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!course) return;
    setLoading(true);

    try {
      const payload = {
        title: form.title.trim(),
        department: form.department,
        department_id: form.department_id || "DPT001",
        credits: Number(form.credits),
        instructor: form.instructor.trim(),
        status: form.status,
        term: form.term,
        semester: form.semester || form.term,
        year: form.year || "2025",
        students: Number(form.students) || 0,
        description: form.description.trim(),
      };

      const res = await updateCourse(course.id, payload);

      if (res.success) {
        toast.success("Course updated successfully");
        onUpdated();
        onClose();
      } else {
        toast.error(res.message || "Failed to update course");
      }
    } catch {
      toast.error("Error updating course");
    } finally {
      setLoading(false);
    }
  };

  if (!open || !course) return null;

  return (
    <Dialog open={open} onClose={onClose} className="relative z-50">
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/40" aria-hidden="true" />

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="w-full max-w-2xl rounded-lg bg-white p-6 shadow-lg space-y-4">
          <div>
            <Dialog.Title className="text-lg font-semibold text-gray-800">
              Edit Course
            </Dialog.Title>
            <p className="text-sm text-gray-500">
              Update the course details below and save your changes.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Code (read-only) & Title */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField label="Course Code" name="code" value={form.code} readOnly disabled />
              <InputField
                label="Course Title"
                name="title"
                value={form.title}
                onChange={handleChange}
                required
              />
            </div>

            {/* Department & Credits */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SelectField
                label="Department"
                name="department"
                value={form.department}
                onChange={handleChange}
                options={departments}
                required
              />
              <InputField
                label="Credits"
                name="credits"
                type="number"
                value={form.credits}
                onChange={handleChange}
                required
                min={1}
                max={6}
              />
            </div>

            {/* Instructor & Status */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField
                label="Instructor"
                name="instructor"
                value={form.instructor}
                onChange={handleChange}
                required
              />
              <SelectField
                label="Status"
                name="status"
                value={form.status}
                onChange={handleChange}
                options={statuses}
                required
              />
            </div>

            {/* Term & Enrollment */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SelectField
                label="Term"
                name="term"
                value={form.term}
                onChange={handleChange}
                options={terms}
                required
              />
              <InputField
                label="Enrollment Count"
                name="students"
                type="number"
                value={form.students}
                onChange={handleChange}
              />
            </div>

            {/* Description */}
            <div>
              <label className="text-sm font-medium text-gray-700">Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Update course description..."
                rows={3}
                className="w-full border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-2 pt-3 border-t">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm rounded-md border hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 text-sm rounded-md bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}

/* 🔹 Reusable Input and Select Components */
function InputField({
  label,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <div>
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <input
        {...props}
        className="w-full border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
      />
    </div>
  );
}

function SelectField({
  label,
  name,
  value,
  onChange,
  options,
  required,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: string[];
  required?: boolean;
}) {
  return (
    <div>
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full border rounded-md px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Select {label}</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt.charAt(0).toUpperCase() + opt.slice(1)}
          </option>
        ))}
      </select>
    </div>
  );
}
