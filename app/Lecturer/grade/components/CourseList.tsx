"use client";

import { useEffect, useState } from "react";
import { BookOpen, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { Course } from "@/lib/lecturerGrades";

interface CourseListProps {
  lecturerId: number;
  courses: Course[];
  selected: Course | null;
  onSelect: (course: Course) => void;
  loading: boolean;
}

export default function CourseList({
  lecturerId,
  courses,
  selected,
  onSelect,
  loading,
}: CourseListProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-gray-800">Your Courses</h2>

      {loading ? (
        <div className="flex justify-center py-12 text-gray-500">
          <Loader2 className="animate-spin mr-2" /> Loading courses...
        </div>
      ) : courses.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((course) => (
            <div
              key={course.id}
              onClick={() => onSelect(course)}
              className={`cursor-pointer border rounded-xl p-4 transition hover:shadow-md ${
                selected?.id === course.id
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="flex items-center gap-3">
                <BookOpen className="text-blue-600" size={22} />
                <div>
                  <h3 className="font-semibold text-gray-800">{course.title}</h3>
                  <p className="text-xs text-gray-500">{course.code}</p>
                </div>
              </div>
              <div className="mt-2 text-sm text-gray-600">
                {course.department || "—"} • {course.semester}
              </div>
              <p className="text-xs text-gray-400 mt-1">
                {course.year || "—"} • {course.credits || "0"} Credits
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center text-gray-500 py-10">
          No courses assigned yet.
        </div>
      )}
    </div>
  );
}
