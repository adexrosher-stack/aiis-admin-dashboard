"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, BookOpenCheck } from "lucide-react";
import toast from "react-hot-toast";
import CourseList from "./components/CourseList";
import StudentTable from "./components/StudentTable";
import { getLecturerCourses, getCourseStudents } from "@/lib/lecturerGrades";
import type { Course, StudentInCourse } from "@/lib/lecturerGrades";

export default function GradesPage() {
  const router = useRouter();
  const [lecturerId, setLecturerId] = useState<number>(NaN);

  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [students, setStudents] = useState<StudentInCourse[]>([]);
  const [filteredStudents, setFilteredStudents] = useState<StudentInCourse[]>([]);
  const [loadingCourses, setLoadingCourses] = useState(false);
  const [loadingStudents, setLoadingStudents] = useState(false);
  const [search, setSearch] = useState("");
  const [gradeFilter, setGradeFilter] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const param = params.get("lecturerId");
    const id = param ? Number(param) : NaN;
    if (!param || isNaN(id)) {
      toast.error("Invalid lecturer ID");
      router.push("/admin/lecturers");
      return;
    }
    setLecturerId(id);
    void fetchCourses(id);
  }, []);

  const fetchCourses = async (id: number) => {
    try {
      setLoadingCourses(true);
      const res = await getLecturerCourses(id);
      if (res.success && res.data?.courses) setCourses(res.data.courses);
      else toast.error(res.message || "Failed to load courses");
    } catch {
      toast.error("Error loading courses");
    } finally {
      setLoadingCourses(false);
    }
  };

  const handleSelectCourse = async (course: Course) => {
    setSelectedCourse(course);
    setLoadingStudents(true);
    try {
      // NOTE: fetch by course.id (COURSE001) — consistent with pivot
      const res = await getCourseStudents(course.id);
      if (res.success && res.data?.students) {
        setStudents(res.data.students);
        setFilteredStudents(res.data.students);
      } else {
        setStudents([]);
        setFilteredStudents([]);
        toast.error("No students found for this course");
      }
    } catch {
      toast.error("Error fetching students");
    } finally {
      setLoadingStudents(false);
    }
  };

  useEffect(() => {
    let filtered = [...students];
    if (search.trim()) {
      filtered = filtered.filter((s) => s.name.toLowerCase().includes(search.toLowerCase()) || s.student_id.toLowerCase().includes(search.toLowerCase()));
    }
    if (gradeFilter) filtered = filtered.filter((s) => s.pivot?.grade_letter === gradeFilter);
    setFilteredStudents(filtered);
  }, [search, gradeFilter, students]);

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800 flex items-center gap-2">
            <BookOpenCheck className="text-blue-600" /> Grade Management
          </h1>
          <p className="text-sm text-gray-500">Assign and manage grades for your students.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <CourseList lecturerId={lecturerId} courses={courses} selected={selectedCourse} onSelect={handleSelectCourse} loading={loadingCourses} />

        <div className="md:col-span-2 space-y-4">
          {selectedCourse ? (
            <>
              <div className="bg-white p-4 border rounded-xl shadow-sm flex flex-wrap gap-3 items-center">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
                  <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search student name or ID..." className="w-full pl-9 pr-3 py-2 border rounded-md text-sm focus:ring-2 focus:ring-blue-500" />
                </div>

                <select value={gradeFilter} onChange={(e) => setGradeFilter(e.target.value)} className="border rounded-md px-3 py-2 text-sm bg-white">
                  <option value="">All Grades</option>
                  {["A", "A-", "B+", "B", "B-", "C+", "C", "D", "F"].map((g) => (<option key={g} value={g}>{g}</option>))}
                </select>
              </div>

              {loadingStudents ? (
                <div className="flex items-center justify-center h-64 border rounded-xl text-gray-500 bg-gray-50">Loading students...</div>
              ) : filteredStudents.length > 0 ? (
                <StudentTable lecturerId={lecturerId} courseId={selectedCourse.id} courseTitle={selectedCourse.title} students={filteredStudents} onGradeUpdated={() => handleSelectCourse(selectedCourse)} />
              ) : (
                <div className="flex items-center justify-center h-64 border rounded-xl text-gray-500 bg-gray-50">No students match your filter.</div>
              )}
            </>
          ) : (
            <div className="flex items-center justify-center h-64 border rounded-xl text-gray-500 bg-gray-50">Select a course to view enrolled students</div>
          )}
        </div>
      </div>
    </div>
  );
}
