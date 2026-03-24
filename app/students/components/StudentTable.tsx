"use client";

import { useEffect, useState, useMemo } from "react";
import {
  Eye,
  Pencil,
  Trash2,
  PlusCircle,
  MoreVertical,
} from "lucide-react";
import EditStudentModal from "./EditStudentModal";
import StudentDetailsModal from "./StudentDetailsModal";
import AddStudentModal from "./AddStudentModal";
import { toast } from "react-hot-toast";
import {
  getAllStudents,
  deleteStudent,
  Student,
  StudentFilters,
  PaginationMeta,
} from "@/lib/students";

export default function StudentTable() {
  const [students, setStudents] = useState<Student[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);
  const [loading, setLoading] = useState(false);

  // Modals
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);

  // Dropdown menu state
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);

  const filters = useMemo<StudentFilters>(() => ({
    search: "",
    page: 1,
    per_page: 10,
  }), []);

  useEffect(() => {
    fetchStudents();
  }, [filters]);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const res = await getAllStudents(filters);
      setStudents(res.data.students);
      setPagination(res.data.pagination || null);
    } catch (err) {
      toast.error("Failed to fetch students");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this student?")) return;

    try {
      const res = await deleteStudent(id);
      if (res.success) {
        toast.success("Student deleted successfully");
        fetchStudents();
      } else {
        toast.error(res.message || "Failed to delete student");
      }
    } catch {
      toast.error("Error deleting student");
    }
  };

  const handleView = (student: Student) => {
    setSelectedStudent(student);
    setIsDetailsOpen(true);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Students</h2>
        <button
          onClick={() => setIsAddOpen(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-md text-sm"
        >
          <PlusCircle size={16} />
          Add Student
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-2 border">#</th>
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Email</th>
              <th className="p-2 border">Program</th>
              <th className="p-2 border">Year</th>
              <th className="p-2 border">Status</th>
              <th className="p-2 border text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="text-center py-6 text-gray-500">
                  Loading students...
                </td>
              </tr>
            ) : students.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-6 text-gray-500">
                  No students found.
                </td>
              </tr>
            ) : (
              students.map((student, index) => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="p-2 border">{index + 1}</td>
                  <td className="p-2 border font-medium">{student.name}</td>
                  <td className="p-2 border">{student.email}</td>
                  <td className="p-2 border">{student.program}</td>
                  <td className="p-2 border">{student.year}</td>
                  <td className="p-2 border">{student.status}</td>

                  {/* Actions */}
                  <td className="p-2 border text-center relative">
                    <button
                      onClick={() =>
                        setOpenMenuId(
                          openMenuId === student.id ? null : student.id
                        )
                      }
                      className="p-2 rounded hover:bg-gray-100"
                    >
                      <MoreVertical size={18} />
                    </button>

                    {openMenuId === student.id && (
                      <div className="absolute right-6 top-10 w-52 bg-white border rounded-lg shadow-lg z-50">
                        <ul className="py-1 text-sm text-gray-700">
                          <li>
                            <button
                              onClick={() => {
                                handleView(student);
                                setOpenMenuId(null);
                              }}
                              className="flex items-center gap-3 px-4 py-2 w-full hover:bg-gray-100"
                            >
                              <Eye size={16} />
                              View Details
                            </button>
                          </li>

                          <li>
                            <button
                              onClick={() => {
                                setSelectedStudent(student);
                                setIsEditOpen(true);
                                setOpenMenuId(null);
                              }}
                              className="flex items-center gap-3 px-4 py-2 w-full hover:bg-gray-100"
                            >
                              <Pencil size={16} />
                              Edit Student
                            </button>
                          </li>

                          <div className="my-1 border-t" />

                          <li>
                            <button
                              onClick={() => {
                                handleDelete(student.id);
                                setOpenMenuId(null);
                              }}
                              className="flex items-center gap-3 px-4 py-2 w-full text-red-600 hover:bg-red-50"
                            >
                              <Trash2 size={16} />
                              Delete
                            </button>
                          </li>
                        </ul>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modals */}
      <StudentDetailsModal
        open={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        studentId={selectedStudent?.id ?? 0}
        onEdit={() => {
          setIsDetailsOpen(false);
          setIsEditOpen(true);
        }}
      />

      {selectedStudent && (
        <EditStudentModal
          open={isEditOpen}
          onClose={() => setIsEditOpen(false)}
          student={selectedStudent}
          onUpdated={fetchStudents}
        />
      )}

      <AddStudentModal
        open={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onCreated={fetchStudents}
      />
    </div>
  );
}
