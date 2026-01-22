"use client";

import { useEffect, useState } from "react";
import { MoreVertical, Plus, Eye, Edit, Trash } from "lucide-react";
import toast from "react-hot-toast";

import {
  getFaculties,
  deleteFaculty,
  Faculty,
} from "@/lib/faculty";

import AddFacultyModal from "./components/AddFacultyModal";
import EditFacultyModal from "./components/EditFacultyModal";
import FacultyDetailsModal from "./components/FacultyDetailsModal";

export default function FacultyPage() {
  const [faculties, setFaculties] = useState<Faculty[]>([]);
  const [loading, setLoading] = useState(true);

  const [addOpen, setAddOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  const [selectedFaculty, setSelectedFaculty] =
    useState<Faculty | null>(null);
  const [facultyToEdit, setFacultyToEdit] =
    useState<Faculty | null>(null);
  const [menuOpenId, setMenuOpenId] =
    useState<number | null>(null);

  /* ================= FETCH ================= */

  const fetchData = async () => {
    try {
      setLoading(true);

      const data = await getFaculties();

      // ✅ CRITICAL FIX: clone before sort
      setFaculties(
        [...data].sort(
          (a, b) =>
            (a.order ?? Infinity) -
            (b.order ?? Infinity)
        )
      );
    } catch {
      toast.error("Failed to load faculty");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  /* ================= DELETE ================= */

  const handleDelete = async (id: number) => {
    if (
      !confirm(
        "Are you sure you want to delete this faculty member?"
      )
    )
      return;

    try {
      await deleteFaculty(id);
      toast.success("Faculty deleted");
      fetchData();
    } catch {
      toast.error("Delete failed");
    }
  };

  /* ================= UI ================= */

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800">
            Faculty Management
          </h2>
          <p className="text-sm text-gray-500">
            Manage faculty members
          </p>
        </div>

        <button
          onClick={() => setAddOpen(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm shadow-sm"
        >
          <Plus size={16} /> Add Faculty
        </button>
      </div>

      {/* Table */}
      <div className="bg-white border rounded-xl shadow-sm overflow-visible">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              {[
                "Order",
                "Name",
                "Title",
                "Degrees",
                "Actions",
              ].map((h) => (
                <th
                  key={h}
                  className="px-4 py-2 text-left text-gray-600 font-medium"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td
                  colSpan={5}
                  className="text-center py-6"
                >
                  Loading...
                </td>
              </tr>
            ) : faculties.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="text-center py-6 text-gray-500"
                >
                  No faculty found
                </td>
              </tr>
            ) : (
              faculties.map((f) => (
                <tr
                  key={f.id}
                  className="border-b hover:bg-gray-50"
                >
                  {/* 🔢 UPDATED ORDER */}
                  <td className="px-4 py-2 font-medium">
                    {f.order ?? "-"}
                  </td>

                  <td className="px-4 py-2 flex items-center gap-3">
                    {f.image_url && (
                      <img
                        src={f.image_url}
                        alt={f.name}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                    )}
                    <span className="font-medium">
                      {f.name}
                    </span>
                  </td>

                  <td className="px-4 py-2">
                    {f.title ?? "-"}
                  </td>

                  <td className="px-4 py-2 text-gray-600">
                    {f.degrees ?? "-"}
                  </td>

                  <td className="px-4 py-2 relative">
                    <button
                      onClick={() =>
                        setMenuOpenId(
                          menuOpenId === f.id
                            ? null
                            : f.id
                        )
                      }
                    >
                      <MoreVertical size={18} />
                    </button>

                    {menuOpenId === f.id && (
                      <div className="absolute right-0 mt-2 bg-white border rounded-md shadow-md text-sm z-[9999] w-44">
                        <button
                          className="flex items-center gap-2 w-full px-3 py-2 hover:bg-gray-100"
                          onClick={() => {
                            setSelectedFaculty(f);
                            setDetailsOpen(true);
                            setMenuOpenId(null);
                          }}
                        >
                          <Eye size={14} /> View Details
                        </button>

                        <button
                          className="flex items-center gap-2 w-full px-3 py-2 hover:bg-gray-100"
                          onClick={() => {
                            setFacultyToEdit(f);
                            setEditOpen(true);
                            setMenuOpenId(null);
                          }}
                        >
                          <Edit size={14} /> Edit
                        </button>

                        <button
                          className="flex items-center gap-2 w-full px-3 py-2 text-red-600 hover:bg-red-50"
                          onClick={() => {
                            setMenuOpenId(null);
                            handleDelete(f.id);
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

      {/* Modals */}
      <AddFacultyModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onCreated={fetchData}
      />

      {selectedFaculty && (
        <FacultyDetailsModal
          open={detailsOpen}
          onClose={() => setDetailsOpen(false)}
          faculty={selectedFaculty}
          onEdit={(faculty) => {
            setDetailsOpen(false);
            setFacultyToEdit(faculty);
            setEditOpen(true);
          }}
        />
      )}

      {facultyToEdit && (
        <EditFacultyModal
          open={editOpen}
          onClose={() => {
            setEditOpen(false);
            setFacultyToEdit(null);
          }}
          faculty={facultyToEdit}
          onUpdated={fetchData} // ✅ GUARANTEED REFRESH
        />
      )}
    </div>
  );
}
