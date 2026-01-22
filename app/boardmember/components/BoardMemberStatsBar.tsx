// src/app/board-members/components/BoardMemberStatsBar.tsx
"use client";
import { Users } from "lucide-react";

interface Props { totalMembers: number; }

export default function BoardMemberStatsBar({ totalMembers }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
      <div className="flex items-center gap-3 rounded-lg p-4 bg-white shadow-sm border">
        <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center">
          <Users className="w-5 h-5 text-indigo-600" />
        </div>
        <div>
          <p className="text-sm text-gray-500">Board Members</p>
          <p className="text-lg font-semibold text-gray-900">{totalMembers}</p>
        </div>
      </div>
    </div>
  );
}
