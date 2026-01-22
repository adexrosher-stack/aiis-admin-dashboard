"use client";

import { useState, useEffect } from "react";
import {
  Plus,
  Search,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
} from "lucide-react";
import { getStudents, deleteStudent, Student } from "@/lib/students";
import AddStudentModal from "./components/AddStudentModal";
import EditStudentModal from "./components/EditStudentModal";
import StudentDetailsModal from "./components/StudentDetailsModal";
import EnrollCourseModal from "./components/EnrollCourseModal";
import toast from "react-hot-toast";

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [search, setSearch] = useState("");
  const [programFilter, setProgramFilter] = useState("");
  const [yearFilter, setYearFilter] = useState("");
  const [loading, setLoading] = useState(true);

  // modals
  const [addOpen, setAddOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  // enroll modal
  const [enrollOpen, setEnrollOpen] = useState(false);
  const [enrollStudentId, setEnrollStudentId] = useState<number | null>(null);

  // action menu
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const res = await getStudents();
      if (res.success && res.data) setStudents(res.data.students);
      else toast.error("Failed to load students");
    } catch {
      toast.error("Error loading students");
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

  const programs = [
    "Bachelor of Theology",
    "Master of Divinity",
    "Master of Theology",
    "PhD in Religious Studies",
  ];
  const years = ["1st Year", "2nd Year", "3rd Year", "4th Year"];

  const filteredStudents = students.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase());
    const matchesProgram = !programFilter || s.program === programFilter;
    const matchesYear = !yearFilter || s.year === yearFilter;
    return matchesSearch && matchesProgram && matchesYear;
  });

  return (
    <div className="p-6 space-y-8">
      {/* Toolbar */}
      <div className="bg-white rounded-xl shadow-sm border p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">Students</h2>
            <p className="text-sm text-gray-500">
              Manage and review student records
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={programFilter}
              onChange={(e) => setProgramFilter(e.target.value)}
              className="border rounded-md px-3 py-2 text-sm bg-white"
            >
              <option value="">All Programs</option>
              {programs.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>

            <select
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              className="border rounded-md px-3 py-2 text-sm bg-white"
            >
              <option value="">All Years</option>
              {years.map((y) => (
                <option key={y}>{y}</option>
              ))}
            </select>

            <button
              onClick={() => setAddOpen(true)}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm shadow-sm"
            >
              <Plus size={16} /> Add Student
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-1/3">
          <Search
            size={16}
            className="absolute left-3 top-2.5 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm border rounded-md bg-gray-50 focus:bg-white"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border rounded-xl shadow-sm overflow-hidden">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              {["#", "Name", "Email", "Program", "Year", "Status", "Actions"].map(
                (h) => (
                  <th
                    key={h}
                    className="px-4 py-2 text-left text-gray-600 font-medium"
                  >
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="text-center py-6 text-gray-500">
                  Loading students...
                </td>
              </tr>
            ) : filteredStudents.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-6 text-gray-500">
                  No students found.
                </td>
              </tr>
            ) : (
              filteredStudents.map((s, i) => (
                <tr key={s.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-2">{i + 1}</td>
                  <td className="px-4 py-2 font-medium">{s.name}</td>
                  <td className="px-4 py-2">{s.email}</td>
                  <td className="px-4 py-2">{s.program}</td>
                  <td className="px-4 py-2">{s.year}</td>
                  <td className="px-4 py-2">{s.status}</td>

                  {/* Actions */}
                  <td className="px-4 py-2 relative">
                    <button
                      onClick={() =>
                        setOpenMenuId(openMenuId === s.id ? null : s.id)
                      }
                      className="p-2 rounded hover:bg-gray-100"
                    >
                      <MoreVertical size={18} />
                    </button>

                    {openMenuId === s.id && (
                      <div className="absolute right-4 mt-2 w-44 bg-white border rounded-md shadow-lg z-50">
                        <button
                          onClick={() => {
                            setSelectedStudent(s);
                            setDetailsOpen(true);
                            setOpenMenuId(null);
                          }}
                          className="flex items-center gap-2 w-full px-4 py-2 text-sm hover:bg-gray-100"
                        >
                          <Eye size={16} />
                          View Details
                        </button>

                        <button
                          onClick={() => {
                            setSelectedStudent(s);
                            setEditOpen(true);
                            setOpenMenuId(null);
                          }}
                          className="flex items-center gap-2 w-full px-4 py-2 text-sm hover:bg-gray-100"
                        >
                          <Edit size={16} />
                          Edit Details
                        </button>

                        <button
                          onClick={() => {
                            handleDelete(s.id);
                            setOpenMenuId(null);
                          }}
                          className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                        >
                          <Trash2 size={16} />
                          Delete
                        </button>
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
      <AddStudentModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onCreated={(id: number) => {
          setEnrollStudentId(id);
          setEnrollOpen(true);
          fetchStudents();
        }}
      />

      {selectedStudent && (
        <StudentDetailsModal
          open={detailsOpen}
          onClose={() => setDetailsOpen(false)}
          studentId={selectedStudent.id}
          onEdit={() => {
            setDetailsOpen(false);
            setEditOpen(true);
          }}
        />
      )}

      {selectedStudent && (
        <EditStudentModal
          open={editOpen}
          onClose={() => setEditOpen(false)}
          student={selectedStudent}
          onUpdated={fetchStudents}
        />
      )}

      {enrollStudentId && (
        <EnrollCourseModal
          open={enrollOpen}
          onClose={() => setEnrollOpen(false)}
          studentId={enrollStudentId}
        />
      )}
    </div>
  );
}
