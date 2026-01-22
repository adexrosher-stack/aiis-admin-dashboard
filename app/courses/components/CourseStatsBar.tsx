"use client";

import { BookOpen, Calendar, CheckCircle, Users } from "lucide-react";

interface CourseStatsBarProps {
  activeCount: number;
  upcomingCount: number;
  completedCount: number;
  totalStudents: number;
}

export default function CourseStatsBar({
  activeCount,
  upcomingCount,
  completedCount,
  totalStudents,
}: CourseStatsBarProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {/* Active Courses */}
      <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 flex justify-between items-center shadow-sm">
        <div>
          <p className="text-sm font-medium text-gray-600">Active Courses</p>
          <p className="text-2xl font-bold text-gray-900">{activeCount}</p>
          <p className="text-xs text-gray-500">Currently running</p>
        </div>
        <div className="bg-indigo-100 p-2 rounded-full">
          <BookOpen className="text-indigo-600" size={22} />
        </div>
      </div>

      {/* Upcoming Courses */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex justify-between items-center shadow-sm">
        <div>
          <p className="text-sm font-medium text-gray-600">Upcoming Courses</p>
          <p className="text-2xl font-bold text-gray-900">{upcomingCount}</p>
          <p className="text-xs text-gray-500">Starting soon</p>
        </div>
        <div className="bg-blue-100 p-2 rounded-full">
          <Calendar className="text-blue-600" size={22} />
        </div>
      </div>

      {/* Completed Courses */}
      <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 flex justify-between items-center shadow-sm">
        <div>
          <p className="text-sm font-medium text-gray-600">Completed Courses</p>
          <p className="text-2xl font-bold text-gray-900">{completedCount}</p>
          <p className="text-xs text-gray-500">Past semesters</p>
        </div>
        <div className="bg-amber-100 p-2 rounded-full">
          <CheckCircle className="text-amber-600" size={22} />
        </div>
      </div>

      {/* Total Students */}
      <div className="bg-green-50 border border-green-100 rounded-xl p-4 flex justify-between items-center shadow-sm">
        <div>
          <p className="text-sm font-medium text-gray-600">Students Enrolled</p>
          <p className="text-2xl font-bold text-gray-900">{totalStudents}</p>
          <p className="text-xs text-gray-500">Current semester</p>
        </div>
        <div className="bg-green-100 p-2 rounded-full">
          <Users className="text-green-600" size={22} />
        </div>
      </div>
    </div>
  );
}
