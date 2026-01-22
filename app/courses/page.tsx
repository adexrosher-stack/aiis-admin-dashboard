"use client";

import { useState, useEffect, useCallback } from "react";
import { Plus, Search, MoreVertical, Eye, Pencil, Trash } from "lucide-react";
import { getCourses, deleteCourse, Course } from "@/lib/course";
import CourseStatsBar from "./components/CourseStatsBar";
import AddCourseModal from "./components/AddCourseModal";
import EditCourseModal from "./components/EditCourseModal";
import AssignLecturerModal from "./components/AssignLecturerModal";
import { BookOpenCheck } from "lucide-react"; // optional icon for Assign option

import CourseDetailsModal from "./components/CourseDetailsModal";
import toast from "react-hot-toast";

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);

  // Modal states
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isAssignOpen, setIsAssignOpen] = useState(false);


  // Stats
  const [activeCourses, setActiveCourses] = useState(0);
  const [upcomingCourses, setUpcomingCourses] = useState(0);
  const [completedCourses, setCompletedCourses] = useState(0);
  const [totalStudents, setTotalStudents] = useState(0);

  /** ✅ Fetch courses with search and stats */
  const fetchCourses = useCallback(async () => {
    try {
      setLoading(true);
      const res = await getCourses(1, searchQuery);

      if (res.success && res.data && Array.isArray(res.data.courses)) {
        const fetched = res.data.courses;
        setCourses(fetched);

        // Stats
        setActiveCourses(fetched.filter((c) => c.status === "active").length);
        setUpcomingCourses(fetched.filter((c) => c.status === "upcoming").length);
        setCompletedCourses(fetched.filter((c) => c.status === "completed").length);
        setTotalStudents(
          fetched.reduce((acc, c) => {
            const count = Array.isArray(c.students)
              ? c.students.length
              : Number(c.students) || 0;
            return acc + count;
          }, 0)
        );
      } else {
        toast.error("Failed to load courses");
      }
    } catch {
      toast.error("Error fetching courses");
    } finally {
      setLoading(false);
    }
  }, [searchQuery]);

  /** 🟢 Fetch on mount and when search changes */
  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  /** 🗑️ Delete handler */
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this course?")) return;
    const res = await deleteCourse(id);
    if (res.success) {
      toast.success("Course deleted successfully");
      fetchCourses();
    } else {
      toast.error("Failed to delete course");
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Course Management</h1>
          <p className="text-sm text-gray-500">View and manage all courses</p>
        </div>
        <button
          onClick={() => setIsAddOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          <Plus size={16} /> Add New Course
        </button>
      </div>

      {/* Stats Bar */}
      <CourseStatsBar
        activeCount={activeCourses}
        upcomingCount={upcomingCourses}
        completedCount={completedCourses}
        totalStudents={totalStudents}
      />

      {/* Search Bar */}
      <div className="flex flex-wrap items-center gap-3 p-4 bg-white rounded-lg shadow-sm">
        <div className="relative flex-1 min-w-[200px]">
          <input
            type="text"
            placeholder="Search by title, code, or instructor"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full border rounded-md px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500"
          />
          <Search className="absolute right-3 top-2.5 text-gray-400 w-4 h-4" />
        </div>
      </div>

      {/* Courses Table */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <h2 className="text-sm font-medium text-gray-700 mb-3">Courses</h2>
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="text-left text-gray-500 border-b">
              <th className="py-2">Code</th>
              <th>Course Title</th>
              <th>Department</th>
              <th>Instructor</th>
              <th>Semester</th>
              <th>Students</th>
              <th>Credits</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={9} className="py-6 text-center text-gray-500">
                  Loading courses...
                </td>
              </tr>
            ) : courses.length > 0 ? (
              courses.map((c) => (
                <tr key={c.id} className="border-b hover:bg-gray-50">
                  <td className="py-2">{c.code}</td>
                  <td>{c.title}</td>
                  <td>{c.department}</td>
                  <td>{c.instructor}</td>
                  <td>{c.semester}</td>
                  <td>
                    {Array.isArray(c.students)
                      ? c.students.length
                      : Number(c.students) || 0}
                  </td>
                  <td>{c.credits}</td>
                  <td>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        c.status === "active"
                          ? "bg-green-100 text-green-700"
                          : c.status === "upcoming"
                          ? "bg-blue-100 text-blue-700"
                          : c.status === "completed"
                          ? "bg-gray-100 text-gray-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>

                  {/* Actions Menu */}
                  <td className="relative">
                    <button
                      onClick={() =>
                        setMenuOpenId(menuOpenId === c.id ? null : c.id)
                      }
                      className="p-2 rounded hover:bg-gray-100"
                    >
                      <MoreVertical size={16} />
                    </button>

                   {menuOpenId === c.id && (
  <div className="absolute right-6 top-2 bg-white border rounded-md shadow-md w-36 z-10">
    <button
      onClick={() => {
        setSelectedCourse(c);
        setIsDetailsOpen(true);
        setMenuOpenId(null);
      }}
      className="flex items-center gap-2 w-full text-left px-3 py-2 hover:bg-gray-50"
    >
      <Eye size={14} /> View
    </button>

                        <button
                          onClick={() => {
                            setSelectedCourse(c);
                            setIsEditOpen(true);
                            setMenuOpenId(null);
                          }}
                          className="flex items-center gap-2 w-full text-left px-3 py-2 hover:bg-gray-50"
                        >
                          <Pencil size={14} /> Edit
                        </button>
                        <button
  onClick={() => {
    setSelectedCourse(c);
    setIsAssignOpen(true);
    setMenuOpenId(null);
  }}
  className="flex items-center gap-2 w-full text-left px-3 py-2 hover:bg-blue-50 text-blue-600"
>
  <BookOpenCheck size={14} /> Assign Lecturer
</button>

                        <button
                          onClick={() => {
                            setMenuOpenId(null);
                            handleDelete(c.id);
                          }}
                          className="flex items-center gap-2 w-full text-left px-3 py-2 text-red-600 hover:bg-red-50"
                        >
                          <Trash size={14} /> Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={9} className="py-6 text-center text-gray-500">
                  No courses found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modals */}
      <AddCourseModal
        open={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onCreated={() => {
          fetchCourses();
          setIsAddOpen(false);
        }}
      />
      <EditCourseModal
        open={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        course={selectedCourse}
        onUpdated={fetchCourses}
      />
<AssignLecturerModal
  open={isAssignOpen}
  onClose={() => setIsAssignOpen(false)}
  courseId={selectedCourse?.id || ""}
  onAssigned={() => {
    fetchCourses();
    setIsAssignOpen(false);
  }}
/>

      <CourseDetailsModal
        open={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        course={selectedCourse}
        onEdit={() => {
          setIsDetailsOpen(false);
          setIsEditOpen(true);
        }}
        setIsAssignOpen={setIsAssignOpen}
      />
    </div>
  );
}
