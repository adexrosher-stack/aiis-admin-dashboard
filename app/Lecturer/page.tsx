"use client";

import { useEffect, useState } from "react";
import { Plus, Search, MoreVertical, Eye, Edit, Trash, BookOpenCheck } from "lucide-react";
import toast from "react-hot-toast";
import { getLecturers, deleteLecturer, Lecturer } from "@/lib/lecturer";
import AddLecturerModal from "./components/AddLecturerModal";
import EditLecturerModal from "./components/EditLecturerModal";
import LecturerDetailsModal from "./components/LecturerDetailsModal";
import { useRouter } from "next/navigation";

interface Pagination {
  total: number;
  per_page: number;
  current_page: number;
  last_page: number;
}

export default function LecturersPage() {
  const [lecturers, setLecturers] = useState<Lecturer[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [loading, setLoading] = useState(true);
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [selectedLecturer, setSelectedLecturer] = useState<Lecturer | null>(null);
  const [menuOpenId, setMenuOpenId] = useState<number | null>(null);

  const router = useRouter();

  useEffect(() => {
    fetchData(page, search);
  }, [page]);

  const fetchData = async (p = 1, q = "") => {
    try {
      setLoading(true);
      const res = await getLecturers(p, q);
      if (res.success && res.data) {
        setLecturers(res.data.lecturers);
        setPagination(res.data.pagination);
      } else {
        toast.error(res.message || "Failed to load lecturers");
      }
    } catch {
      toast.error("Error loading lecturers");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this lecturer?")) return;
    try {
      const res = await deleteLecturer(id);
      if (res.success) {
        toast.success("Lecturer deleted");
        fetchData(page);
      }
    } catch {
      toast.error("Delete failed");
    }
  };

  const filtered = lecturers.filter((l) => {
    const s = search.toLowerCase();
    const matchesSearch =
      l.name.toLowerCase().includes(s) ||
      l.email.toLowerCase().includes(s) ||
      String(l.id).includes(s);

    const matchesStatus = !statusFilter || l.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statuses = ["Active", "On Leave", "Retired"];

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800">Lecturer Management</h2>
          <p className="text-sm text-gray-500">Manage lecturer profiles and status</p>
        </div>
        <button
          onClick={() => setAddOpen(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm shadow-sm"
        >
          <Plus size={16} /> Add Lecturer
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl shadow-sm border flex flex-wrap gap-3 items-center">
        <div className="relative w-full md:w-1/3">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              fetchData(1, e.target.value);
            }}
            placeholder="Search name, email, or ID..."
            className="w-full pl-9 pr-3 py-2 border rounded-md text-sm bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <select
          className="border rounded-md px-3 py-2 text-sm bg-white"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All Statuses</option>
          {statuses.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white border rounded-xl shadow-sm overflow-visible w-full relative">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              {["ID", "Name", "Email", "Department", "Status", "Actions"].map((h) => (
                <th key={h} className="px-4 py-2 text-left text-gray-600 font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="text-center py-6">
                  Loading...
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-6 text-gray-500">
                  No results
                </td>
              </tr>
            ) : (
              filtered.map((l) => (
                <tr key={l.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-2 font-medium">{l.id}</td>
                  <td className="px-4 py-2">{l.name}</td>
                  <td className="px-4 py-2 text-gray-600">{l.email}</td>
                  <td className="px-4 py-2">{l.department || "—"}</td>
                  <td className="px-4 py-2">
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        l.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : l.status === "On Leave"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {l.status}
                    </span>
                  </td>

                  <td className="px-4 py-2 relative">
                    <button onClick={() => setMenuOpenId(menuOpenId === l.id ? null : l.id)}>
                      <MoreVertical size={18} />
                    </button>

                    {menuOpenId === l.id && (
                      <div className="absolute right-0 mt-2 bg-white border rounded-md shadow-md text-sm z-[9999] w-48">
                        <button
                          className="flex items-center gap-2 w-full text-left px-3 py-2 hover:bg-gray-100"
                          onClick={() => {
                            setSelectedLecturer(l);
                            setDetailsOpen(true);
                            setMenuOpenId(null);
                          }}
                        >
                          <Eye size={14} /> View Details
                        </button>

                        <button
                          className="flex items-center gap-2 w-full text-left px-3 py-2 hover:bg-gray-100"
                          onClick={() => {
                            setSelectedLecturer(l);
                            setEditOpen(true);
                            setMenuOpenId(null);
                          }}
                        >
                          <Edit size={14} /> Edit Lecturer
                        </button>

                        {/* 🧑‍🏫 Manage Grades Button */}
                        <button
                          className="flex items-center gap-2 w-full text-left px-3 py-2 text-blue-600 hover:bg-blue-50"
                          onClick={() => {
                            router.push(`/Lecturer/grade?lecturerId=${l.id}`);

                            setMenuOpenId(null);
                          }}
                        >
                          <BookOpenCheck size={14} /> Manage Grades
                        </button>

                        <button
                          className="flex items-center gap-2 w-full text-left px-3 py-2 text-red-600 hover:bg-red-50"
                          onClick={() => {
                            setMenuOpenId(null);
                            handleDelete(l.id);
                          }}
                        >
                          <Trash size={14} /> Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pagination && (
        <div className="flex justify-between items-center mt-4 text-sm">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Prev
          </button>
          <span>
            Page {pagination.current_page} of {pagination.last_page}
          </span>
          <button
            disabled={page === pagination.last_page}
            onClick={() => setPage((p) => p + 1)}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}

      {/* Modals */}
      <AddLecturerModal open={addOpen} onClose={() => setAddOpen(false)} onCreated={() => fetchData()} />

      {selectedLecturer && (
        <>
          <LecturerDetailsModal open={detailsOpen} onClose={() => setDetailsOpen(false)} lecturer={selectedLecturer} />
          <EditLecturerModal open={editOpen} onClose={() => setEditOpen(false)} lecturer={selectedLecturer} onUpdated={() => fetchData()} />
        </>
      )}
    </div>
  );
}
