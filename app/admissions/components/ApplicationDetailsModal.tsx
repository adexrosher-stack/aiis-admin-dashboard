"use client";

import { useEffect, useState } from "react";
import {
  getAdmissionById,
  updateAdmissionStatus,
} from "@/lib/admission";
import {
  AdmissionDetails,
  AdmissionStatus,
} from "@/lib/types/admission";

interface Props {
  id: number;
  onClose: () => void;
  onUpdated: () => void;
}

export default function ApplicationDetailsModal({
  id,
  onClose,
  onUpdated,
}: Props) {
  const [data, setData] = useState<AdmissionDetails | null>(null);

  useEffect(() => {
    getAdmissionById(id).then(setData);
  }, [id]);

  if (!data) return null;

  const changeStatus = async (status: AdmissionStatus) => {
    await updateAdmissionStatus(id, status);
    onUpdated();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
      <div className="bg-[#0b0f1a] p-6 rounded-xl w-full max-w-4xl text-white">
        <h2 className="text-xl font-semibold">Application Details</h2>

        <p className="text-sm text-gray-400 mb-4">
          {data.first_name} {data.last_name} — {data.application_number}
        </p>

        <div className="grid grid-cols-2 gap-6 text-sm">
          <div>
            <p>Email: {data.email}</p>
            <p>Phone: {data.phone}</p>
          </div>
          <div>
            <p>Program: {data.program_of_interest}</p>
            <p>Status: {data.status}</p>
          </div>
        </div>

        <div className="mt-6 flex gap-4">
          <button onClick={() => changeStatus("approved")}>Approve</button>
          <button onClick={() => changeStatus("waitlist")}>Waitlist</button>
          <button onClick={() => changeStatus("rejected")}>Reject</button>
          <button onClick={onClose} className="ml-auto">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
