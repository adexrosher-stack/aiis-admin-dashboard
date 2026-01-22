"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { updateStudent, Student } from "@/lib/students";
import { toast } from "react-hot-toast";

interface EditStudentModalProps {
  open: boolean;
  onClose: () => void;
  onUpdated: () => void;
  student: Student | null;
}

interface EditFormData {
  name: string;
  email: string;
  program: string;
  year: string;
  status: string;
  gpa: string;
}

export default function EditStudentModal({
  open,
  onClose,
  onUpdated,
  student,
}: EditStudentModalProps) {
  const [form, setForm] = useState<EditFormData>({
    name: "",
    email: "",
    program: "",
    year: "",
    status: "",
    gpa: "",
  });

  const [loading, setLoading] = useState(false);

  const programs = [
    "Bachelor of Theology",
    "Master of Divinity",
    "Master of Theology",
    "PhD in Religious Studies",
    "Certificate in Biblical Studies",
    "Bachelor of Religious Education",
  ];

  const years = ["1st Year", "2nd Year", "3rd Year", "4th Year"];
  const statuses = ["Active", "On Leave", "Graduated", "Suspended"];

  // Prefill form when modal opens
  useEffect(() => {
    if (student) {
      setForm({
        name: student.name ?? "",
        email: student.email ?? "",
        program: student.program ?? "",
        year: student.year ?? "",
        status: student.status ?? "",
        gpa:
          student.gpa !== null && typeof student.gpa !== "undefined"
            ? String(student.gpa)
            : "",
      });
    }
  }, [student]);

  if (!open || !student) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload: Partial<Student> = {
      name: form.name,
      email: form.email,
      program: form.program,
      year: form.year,
      status: form.status,
      gpa:
        form.gpa === ""
          ? null
          : Number.isNaN(Number(form.gpa))
          ? null
          : parseFloat(form.gpa),
    };

    try {
      setLoading(true);
      // ✅ Use PATCH to match your Laravel route
      const res = await updateStudent(student.id, payload);

      if (res?.success) {
        toast.success("Student updated successfully!");
        onUpdated();
        onClose(); // ✅ Close modal after successful update
      } else {
        toast.error(res?.message || "Failed to update student");
      }
    } catch (err) {
      console.error("Error updating student:", err);
      toast.error("Error updating student");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-lg rounded-lg shadow-lg p-6 relative">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">Edit Student</h2>
            <p className="text-sm text-gray-500">
              Update student information in the system
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Student ID (readonly) */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Student ID
            </label>
            <input
              type="text"
              value={student.student_id ?? "N/A"}
              readOnly
              className="mt-1 block w-full rounded-md border border-gray-300 bg-gray-100 px-3 py-2 text-sm"
            />
          </div>

          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Full Name
            </label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
              placeholder="Enter full name"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
              placeholder="student@example.com"
            />
          </div>

          {/* Program */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Program
            </label>
            <select
              name="program"
              value={form.program}
              onChange={handleChange}
              required
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm bg-white"
            >
              <option value="">Select program</option>
              {programs.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          {/* Year */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Year
            </label>
            <select
              name="year"
              value={form.year}
              onChange={handleChange}
              required
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm bg-white"
            >
              <option value="">Select year</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Status
            </label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              required
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm bg-white"
            >
              <option value="">Select status</option>
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* GPA */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              GPA
            </label>
            <input
              name="gpa"
              type="number"
              step="0.01"
              value={form.gpa}
              onChange={handleChange}
              placeholder="e.g., 3.8"
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
          </div>

          {/* Footer buttons */}
          <div className="flex justify-end gap-2 pt-4 border-t">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-4 py-2 rounded-md border text-sm text-gray-700 hover:bg-gray-100 disabled:opacity-60"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 rounded-md bg-blue-600 text-white text-sm hover:bg-blue-700 disabled:opacity-60"
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
