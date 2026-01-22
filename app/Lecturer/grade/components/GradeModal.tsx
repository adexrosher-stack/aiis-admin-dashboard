"use client";

import { useState, useEffect } from "react";
import { X, CheckCircle2, Loader2, History } from "lucide-react";
import toast from "react-hot-toast";
import {
  assignGrade,
  getGradeHistory,
  type StudentInCourse,
  type GradeHistoryEntry,
} from "@/lib/lecturerGrades";

interface GradeModalProps {
  open: boolean;
  onClose: () => void;
  lecturerId: number;
  courseId: string;
  student: StudentInCourse;
  onGraded: () => void;
}

const gradeOptions = [,"A+","A", "A-", "B+", "B", "B-", "C+", "C", "D", "F"];

export default function GradeModal({
  open,
  onClose,
  lecturerId,
  courseId,
  student,
  onGraded,
}: GradeModalProps) {
  const [grade, setGrade] = useState(student.pivot?.grade_letter || "");
  const [academicYear, setAcademicYear] = useState("2024/2025");
  const [semester, setSemester] = useState("Semester 1");

  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(false);

  const [history, setHistory] = useState<GradeHistoryEntry[]>([]);

  // 🔹 Load grade history on open
  useEffect(() => {
    if (open) {
      loadHistory();
    }
  }, [open]);

const loadHistory = async () => {
  setHistoryLoading(true);

  try {
    const res = await getGradeHistory(student.id, courseId);

    console.log(res);  // Log the response to check what data is coming back

    if (res.success && Array.isArray(res.data)) {
      setHistory(res.data);  // Set grade history
    } else {
      setHistory([]);  // No history found, setting empty array
    }
  } catch (error) {
    console.error(error);
    toast.error("Failed to load grade history");
  } finally {
    setHistoryLoading(false);
  }
};



  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!grade) return toast.error("Please select a grade");

    try {
      setLoading(true);

      const res = await assignGrade(
        lecturerId,
        courseId,
        student.id,
        grade,
        academicYear,
        semester
      );

      if (res.success) {
        toast.success("Grade assigned successfully!");
        onClose();
        onGraded();
      } else {
        toast.error(res.message || "Failed to assign grade");
      }
    } catch {
      toast.error("Error assigning grade");
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/10 backdrop-blur-sm flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-lg animate-fadeIn border">
        {/* Header */}
        <div className="flex justify-between items-center border-b px-5 py-4">
          <h3 className="text-lg font-semibold text-gray-800">
            Assign Grade – {student.name}
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Grade select */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Select Grade
            </label>
            <select
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500"
            >
              <option value="">-- Choose a grade --</option>
              {gradeOptions.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          {/* Academic Year & Semester */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-600">Academic Year</label>
              <input
                type="text"
                value={academicYear}
                onChange={(e) => setAcademicYear(e.target.value)}
                className="w-full border rounded-lg p-2"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">Semester</label>
              <select
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                className="w-full border rounded-lg p-2"
              >
                <option>Semester 1</option>
                <option>Semester 2</option>
              </select>
            </div>
          </div>

          {/* Grade History */}
          <div className="border rounded-lg p-4 bg-gray-50">
            <div className="flex items-center gap-2 font-medium text-gray-700 mb-2">
              <History className="w-4 h-4" /> Grade History
            </div>

            {historyLoading ? (
              <p className="text-gray-500 text-sm">Loading history...</p>
            ) : history.length === 0 ? (
              <p className="text-gray-400 text-sm italic">No previous grades</p>
            ) : (
              <ul className="space-y-2 text-sm">
                {history.map((entry) => (
                  <li key={entry.id} className="p-2 border rounded bg-white">
                    <div className="font-semibold text-gray-700">
                      {entry.old_grade_letter} → {entry.new_grade_letter}
                    </div>
                    <div className="text-xs text-gray-500">
                      {entry.academic_year} • {entry.semester}
                    </div>
                    {entry.remarks && (
                      <div className="text-xs text-gray-600">
                        Note: {entry.remarks}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Footer */}
          <div className="flex justify-end items-center gap-3 border-t pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border text-gray-600 hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 rounded-lg bg-blue-600 text-white flex items-center gap-2 hover:bg-blue-700 disabled:opacity-70"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
              Save Grade
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
