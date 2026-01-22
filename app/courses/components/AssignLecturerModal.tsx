"use client";

import { Dialog } from "@headlessui/react";
import { useEffect, useState } from "react";
import { Loader2, UserPlus, X } from "lucide-react";
import toast from "react-hot-toast";
import { assignLecturersToCourse } from "@/lib/lecturerCourse";
import { getLecturers } from "@/lib/lecturer"; // existing endpoint
import type { Lecturer } from "@/lib/lecturer";

/* -------------------------------------------------------
   🔹 Props
------------------------------------------------------- */
interface AssignLecturerModalProps {
  open: boolean;
  onClose: () => void;
  courseId: string | number;
  onAssigned: () => void; // callback to refresh data
}

/* -------------------------------------------------------
   🔹 Component
------------------------------------------------------- */
export default function AssignLecturerModal({
  open,
  onClose,
  courseId,
  onAssigned,
}: AssignLecturerModalProps) {
  const [lecturers, setLecturers] = useState<Lecturer[]>([]);
  const [selectedLecturers, setSelectedLecturers] = useState<number[]>([]);
  const [academicYear, setAcademicYear] = useState("");
  const [semester, setSemester] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);

  /* -------------------------------------------------------
     🧩 Fetch Lecturers
  ------------------------------------------------------- */
  useEffect(() => {
    if (open) void fetchLecturers();
  }, [open]);

  async function fetchLecturers(): Promise<void> {
    try {
      setFetching(true);
      const res = await getLecturers(1, ""); // pagination (page 1)
      if (res.success && res.data?.lecturers) {
        setLecturers(res.data.lecturers);
      } else {
        setLecturers([]);
      }
    } catch {
      toast.error("Failed to load lecturers");
    } finally {
      setFetching(false);
    }
  }

  /* -------------------------------------------------------
     🧩 Handle Assign
  ------------------------------------------------------- */
  async function handleAssign(e: React.FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault();

    if (!academicYear || !semester || selectedLecturers.length === 0) {
      toast.error("Please select lecturers, year, and semester");
      return;
    }

    try {
      setLoading(true);
      const res = await assignLecturersToCourse(
        courseId,
        selectedLecturers,
        academicYear,
        semester
      );

      if (res.success) {
        toast.success("Lecturers assigned successfully!");
        onAssigned();
        onClose();
      } else {
        toast.error(res.message || "Failed to assign lecturers");
      }
    } catch {
      toast.error("Error assigning lecturers");
    } finally {
      setLoading(false);
    }
  }

  /* -------------------------------------------------------
     🧩 Handle Checkbox
  ------------------------------------------------------- */
  function toggleLecturer(id: number): void {
    setSelectedLecturers((prev) =>
      prev.includes(id) ? prev.filter((l) => l !== id) : [...prev, id]
    );
  }

  if (!open) return null;

  /* -------------------------------------------------------
     🧩 Modal UI
  ------------------------------------------------------- */
  return (
    <Dialog open={open} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/40" aria-hidden="true" />

      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="w-full max-w-lg bg-white rounded-2xl shadow-lg">
          {/* Header */}
          <div className="flex justify-between items-center border-b px-5 py-3">
            <div className="flex items-center gap-2">
              <UserPlus className="text-blue-600" size={18} />
              <Dialog.Title className="text-lg font-semibold text-gray-800">
                Assign Lecturers to Course
              </Dialog.Title>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition"
            >
              <X size={20} />
            </button>
          </div>

          {/* Body */}
          <form onSubmit={handleAssign} className="p-6 space-y-5">
            {/* Academic Info */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-600 font-medium">
                  Academic Year
                </label>
                <input
                  type="text"
                  value={academicYear}
                  onChange={(e) => setAcademicYear(e.target.value)}
                  placeholder="e.g., 2024/2025"
                  className="mt-1 w-full border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="text-sm text-gray-600 font-medium">
                  Semester
                </label>
                <select
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  className="mt-1 w-full border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select semester</option>
                  <option value="Semester 1">Semester 1</option>
                  <option value="Semester 2">Semester 2</option>
                </select>
              </div>
            </div>

            {/* Lecturers List */}
            <div>
              <label className="text-sm font-medium text-gray-600 mb-2 block">
                Select Lecturers
              </label>

              {fetching ? (
                <div className="flex justify-center py-8 text-gray-500">
                  <Loader2 className="animate-spin mr-2" /> Loading lecturers...
                </div>
              ) : lecturers.length > 0 ? (
                <div className="max-h-64 overflow-y-auto border rounded-md divide-y">
                  {lecturers.map((lecturer) => (
                    <label
                      key={lecturer.id}
                      className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 cursor-pointer text-sm"
                    >
                      <input
                        type="checkbox"
                        checked={selectedLecturers.includes(lecturer.id)}
                        onChange={() => toggleLecturer(lecturer.id)}
                        className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                      />
                      <div>
                        <p className="font-medium text-gray-800">{lecturer.name}</p>
                        <p className="text-gray-500 text-xs">{lecturer.email}</p>
                      </div>
                    </label>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm py-4 text-center">
                  No lecturers found.
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-3 border-t">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm border rounded-md hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-5 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center gap-2 disabled:opacity-70"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <UserPlus className="w-4 h-4" />
                )}
                Assign
              </button>
            </div>
          </form>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}
