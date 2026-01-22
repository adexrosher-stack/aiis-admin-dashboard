"use client";

import { useState } from "react";
import { User, Edit3 } from "lucide-react";
import GradeModal from "./GradeModal";
import { StudentInCourse } from "@/lib/lecturerGrades";

interface StudentTableProps {
  lecturerId: number;
  courseId: string; // COURSE001
  courseTitle: string;
  students: StudentInCourse[];
  onGradeUpdated: () => void;
}

export default function StudentTable({
  lecturerId,
  courseId,
  students,
  onGradeUpdated,
}: StudentTableProps) {
  const [selectedStudent, setSelectedStudent] = useState<StudentInCourse | null>(null);
  const [gradeModalOpen, setGradeModalOpen] = useState(false);

  return (
    <div className="mt-6">
      {students.length === 0 ? (
        <p className="text-gray-500 text-sm">No students enrolled in this course.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm border rounded-lg overflow-hidden">
            <thead className="bg-gray-50 text-gray-600 border-b">
              <tr>
                <th className="px-4 py-2 text-left">#</th>
                <th className="px-4 py-2 text-left">Name</th>
                <th className="px-4 py-2 text-left">Email</th>
                <th className="px-4 py-2 text-left">Grade</th>
                <th className="px-4 py-2 text-left">Actions</th>
              </tr>
            </thead>

            <tbody>
              {students.map((s, idx) => (
                <tr key={s.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-2">{idx + 1}</td>
                  <td className="px-4 py-2 flex items-center gap-2">
                    <User className="w-4 h-4 text-blue-500" /> {s.name}
                  </td>
                  <td className="px-4 py-2">{s.email}</td>
                  <td className="px-4 py-2 font-medium">
                    {s.pivot?.grade_letter ? (
                      <span className={`px-2 py-1 rounded text-xs ${
                        s.pivot.grade_letter.startsWith('A') ? 'bg-green-100 text-green-700' :
                        s.pivot.grade_letter.startsWith('B') ? 'bg-blue-100 text-blue-700' :
                        s.pivot.grade_letter.startsWith('C') ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {s.pivot.grade_letter}
                      </span>
                    ) : (
                      <span className="text-gray-400 italic">Not graded</span>
                    )}
                  </td>
                  <td className="px-4 py-2">
                    <button onClick={() => { setSelectedStudent(s); setGradeModalOpen(true); }} className="text-blue-600 flex items-center gap-1">
                      <Edit3 className="w-4 h-4" /> Grade
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selectedStudent && (
        <GradeModal
          open={gradeModalOpen}
          onClose={() => setGradeModalOpen(false)}
          lecturerId={lecturerId}
          courseId={courseId}
          student={selectedStudent}
          onGraded={onGradeUpdated}
        />
      )}
    </div>
  );
}
