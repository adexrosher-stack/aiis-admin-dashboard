"use client";

import { useEffect, useState } from "react";
import { getAdmissionStats } from "@/lib/admission";
import { AdmissionStats } from "@/lib/types/admission";

export default function StatusCards() {
  const [stats, setStats] = useState<AdmissionStats | null>(null);

  useEffect(() => {
    getAdmissionStats().then(setStats);
  }, []);

  if (!stats) {
    return (
      <div className="grid grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-20 rounded-xl bg-gray-800 animate-pulse"
          />
        ))}
      </div>
    );
  }

  const cards: {
    label: string;
    value: number;
    color: string;
  }[] = [
    { label: "Pending", value: stats.pending, color: "bg-gray-700" },
    { label: "Approved", value: stats.approved, color: "bg-green-600" },
    { label: "Rejected", value: stats.rejected, color: "bg-red-600" },
    { label: "Incomplete", value: stats.incomplete, color: "bg-blue-600" },
  ];

  return (
    <div className="grid grid-cols-4 gap-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className={`p-4 rounded-xl text-white ${card.color}`}
        >
          <p className="text-sm text-white/70">{card.label}</p>
          <p className="text-2xl font-semibold">{card.value}</p>
        </div>
      ))}
    </div>
  );
}
