"use client";

import { Building2, BookOpen, Users, GraduationCap } from "lucide-react";

interface DepartmentStatsBarProps {
  totalDepartments: number;
  totalCourses: number;
  totalFaculty: number;
  totalStudents: number;
}

export default function DepartmentStatsBar({
  totalDepartments,
  totalCourses,
  totalFaculty,
  totalStudents,
}: DepartmentStatsBarProps) {
  const stats = [
    {
      label: "Departments",
      value: totalDepartments,
      icon: <Building2 className="w-5 h-5 text-blue-600" />,
      color: "bg-blue-50 text-blue-700",
    },
    {
      label: "Courses",
      value: totalCourses,
      icon: <BookOpen className="w-5 h-5 text-indigo-600" />,
      color: "bg-indigo-50 text-indigo-700",
    },
    {
      label: "Faculty",
      value: totalFaculty,
      icon: <Users className="w-5 h-5 text-green-600" />,
      color: "bg-green-50 text-green-700",
    },
    {
      label: "Students",
      value: totalStudents,
      icon: <GraduationCap className="w-5 h-5 text-purple-600" />,
      color: "bg-purple-50 text-purple-700",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={`flex items-center gap-3 rounded-lg p-4 bg-white shadow-sm border hover:shadow-md transition`}
        >
          <div
            className={`flex items-center justify-center w-10 h-10 rounded-full ${stat.color}`}
          >
            {stat.icon}
          </div>
          <div>
            <p className="text-sm text-gray-500">{stat.label}</p>
            <p className="text-lg font-semibold text-gray-900">
              {stat.value.toLocaleString()}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
