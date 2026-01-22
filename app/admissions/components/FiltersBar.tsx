"use client";

import { AdmissionStatus } from "@/lib/types/admission";

export interface AdmissionFilters {
  search?: string;
  status?: AdmissionStatus;
}

interface Props {
  onChange: (filters: AdmissionFilters) => void;
}

export default function FiltersBar({ onChange }: Props) {
  return (
    <div className="flex gap-4 bg-[#0f172a] p-4 rounded-xl">
      {/* Search */}
      <input
        type="text"
        placeholder="Search by name, email, or ID"
        className="flex-1 bg-black/40 px-4 py-2 rounded-lg text-sm text-white outline-none"
        onChange={(e) =>
          onChange({
            search: e.target.value || undefined,
          })
        }
      />

      {/* Status Filter */}
      <select
        className="bg-black/40 px-4 py-2 rounded-lg text-sm text-white outline-none"
        onChange={(e) =>
          onChange({
            status: (e.target.value || undefined) as AdmissionStatus,
          })
        }
      >
        <option value="">All Status</option>
        <option value="pending">Pending</option>
        <option value="approved">Approved</option>
        <option value="waitlist">Waitlist</option>
        <option value="rejected">Rejected</option>
        <option value="incomplete">Incomplete</option>
      </select>
    </div>
  );
}
