"use client";

import { useState, useEffect, useCallback } from "react";
import { Plus, Search, MoreVertical, Eye, Pencil, Trash } from "lucide-react";
import toast from "react-hot-toast";
import {
  Department,
  getDepartments,
  deleteDepartment,
  createDepartment,
  updateDepartment,
  DepartmentListResponse,
  ApiResponse,
} from "@/lib/department";

import DepartmentStatsBar from "./components/DepartmentStatsBar";
import AddDepartmentModal from "./components/AddDepartmentModal";
import EditDepartmentModal from "./components/EditDepartmentModal";
import DepartmentDetailsModal from "./components/DepartmentDetailsModal";

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null);
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const [pagination, setPagination] = useState({
    total: 0,
    per_page: 10,
    current_page: 1,
    last_page: 1,
  });

  
  const fetchDepartments = useCallback(async () => {
    try {
      setLoading(true);
      const res: ApiResponse<DepartmentListResponse> = await getDepartments(
        pagination.current_page,
        searchQuery
      );

      if (res.success && res.data && Array.isArray(res.data.departments)) {
        const fetched = res.data.departments;
        setDepartments(fetched);
        setPagination(res.data.pagination);
      } else {
        toast.error("Failed to load departments");
      }
    } catch {
      toast.error("Error fetching departments");
    } finally {
      setLoading(false);
    }
  }, [searchQuery, pagination.current_page]);

  
  useEffect(() => {
    fetchDepartments();
  }, [fetchDepartments]);

  /** 🗑️ Delete handler */
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this department?")) return;
    const res = await deleteDepartment(id);
    if (res.success) {
      toast.success("Department deleted successfully");
      fetchDepartments();
    } else {
      toast.error("Failed to delete department");
    }
  };

  /** ✏️ Create handler */
  const handleCreate = async (payload: Partial<Department>) => {
    const res = await createDepartment(payload);
    if (res.success) {
      toast.success("Department created successfully");
      setIsAddOpen(false);
      fetchDepartments();
    } else {
      toast.error(res.message || "Failed to create department");
    }
  };

  /** 🧾 Update handler */
  const handleUpdate = async (id: string, payload: Partial<Department>) => {
    const res = await updateDepartment(id, payload);
    if (res.success) {
      toast.success("Department updated successfully");
      setIsEditOpen(false);
      fetchDepartments();
    } else {
      toast.error(res.message || "Failed to update department");
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Department Management</h1>
          <p className="text-sm text-gray-500">View and manage all departments</p>
        </div>
        <button
          onClick={() => setIsAddOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          <Plus size={16} /> Add New Department
        </button>
      </div>

      {/* Stats Bar */}
      <DepartmentStatsBar
        totalDepartments={departments.length}
        totalCourses={0}
        totalFaculty={0}
        totalStudents={0}
      />

      {/* Search Bar */}
      <div className="flex flex-wrap items-center gap-3 p-4 bg-white rounded-lg shadow-sm">
        <div className="relative flex-1 min-w-[200px]">
          <input
            type="text"
            placeholder="Search by name or head"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full border rounded-md px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500"
          />
          <Search className="absolute right-3 top-2.5 text-gray-400 w-4 h-4" />
        </div>
      </div>

      {/* Departments Table */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <h2 className="text-sm font-medium text-gray-700 mb-3">Departments</h2>
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="text-left text-gray-500 border-b">
              <th className="py-2">Department ID</th>
              <th>Name</th>
              <th>Head</th>
              <th>Established</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} className="py-6 text-center text-gray-500">
                  Loading departments...
                </td>
              </tr>
            ) : departments.length > 0 ? (
              departments.map((d) => (
                <tr key={d.id} className="border-b hover:bg-gray-50">
                  <td className="py-2">{d.id}</td>
                  <td>{d.name}</td>
                  <td>{d.head_of_department || "-"}</td>
                  <td>
                    {d.established
                      ? new Date(d.established).toLocaleDateString()
                      : "-"}
                  </td>
                  <td className="relative">
                    <button
                      onClick={() =>
                        setMenuOpenId(menuOpenId === d.id ? null : d.id)
                      }
                      className="p-2 rounded hover:bg-gray-100"
                    >
                      <MoreVertical size={16} />
                    </button>

                    {menuOpenId === d.id && (
                      <div className="absolute right-6 top-2 bg-white border rounded-md shadow-md w-36 z-10">
                        <button
                          onClick={() => {
                            setSelectedDepartment(d);
                            setIsDetailsOpen(true);
                            setMenuOpenId(null);
                          }}
                          className="flex items-center gap-2 w-full text-left px-3 py-2 hover:bg-gray-50"
                        >
                          <Eye size={14} /> View Details
                        </button>
                        <button
                          onClick={() => {
                            setSelectedDepartment(d);
                            setIsEditOpen(true);
                            setMenuOpenId(null);
                          }}
                          className="flex items-center gap-2 w-full text-left px-3 py-2 hover:bg-gray-50"
                        >
                          <Pencil size={14} /> Edit
                        </button>
                        <button
                          onClick={() => {
                            setMenuOpenId(null);
                            handleDelete(d.id);
                          }}
                          className="flex items-center gap-2 w-full text-left px-3 py-2 text-red-600 hover:bg-red-50"
                        >
                          <Trash size={14} /> Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="py-6 text-center text-gray-500">
                  No departments found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modals */}
      <AddDepartmentModal
        open={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onCreated={fetchDepartments}
      />
      <EditDepartmentModal
        open={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        department={selectedDepartment}
        onUpdated={fetchDepartments}
      />
      <DepartmentDetailsModal
        open={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        department={selectedDepartment}
        onEdit={() => {
          setIsDetailsOpen(false);
          setIsEditOpen(true);
        }}
      />
    </div>
  );
}
