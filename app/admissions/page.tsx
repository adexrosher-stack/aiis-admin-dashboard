"use client";

import { useEffect, useState } from "react";
import { getAdmissions } from "@/lib/admission";
import { AdmissionListItem } from "@/lib/types/admission";

import StatusCards from "./components/StatusCards";
import FiltersBar, { AdmissionFilters } from "./components/FiltersBar";
import ApplicationList from "./components/ApplicationList";
import ApplicationDetailsModal from "./components/ApplicationDetailsModal";

export default function AdmissionPage() {
  const [applications, setApplications] = useState<AdmissionListItem[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [filters, setFilters] = useState<AdmissionFilters>({});

  useEffect(() => {
    getAdmissions(filters).then(setApplications);
  }, [filters]);

  return (
    <div className="space-y-6 text-white">
      <h1 className="text-2xl font-semibold">Application Management</h1>

      <StatusCards />

      <FiltersBar onChange={setFilters} />

      <ApplicationList
        data={applications}
        onView={(id) => setSelectedId(id)}
      />

      {selectedId !== null && (
        <ApplicationDetailsModal
          id={selectedId}
          onClose={() => setSelectedId(null)}
          onUpdated={() => getAdmissions(filters).then(setApplications)}
        />
      )}
    </div>
  );
}
