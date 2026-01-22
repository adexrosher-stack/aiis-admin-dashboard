"use client";

import { useState, useEffect } from "react";
import { Department, updateDepartment } from "@/lib/department";
import toast from "react-hot-toast";
import { X } from "lucide-react";

interface EditDepartmentModalProps {
  open: boolean;
  onClose: () => void;
  department: Department | null;
  onUpdated: () => Promise<void>;
}

export default function EditDepartmentModal({
  open,
  onClose,
  department,
  onUpdated,
}: EditDepartmentModalProps) {
  const [form, setForm] = useState({
    name: "",
    description: "",
    head_of_department: "",
    established: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (department) {
      setForm({
        name: department.name || "",
        description: department.description || "",
        head_of_department: department.head_of_department || "",
        established: department.established || "",
      });
    }
  }, [department]);

  const handleChange = <K extends keyof typeof form>(key: K, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!department) return;

    setLoading(true);
    try {
      // only include editable fields
      const payload = {
        name: form.name.trim(),
        description: form.description.trim(),
        head_of_department: form.head_of_department.trim(),
        established: form.established || null,
      };

      const res = await updateDepartment(department.id, payload);
      if (res.success) {
        toast.success("Department updated successfully");
        await onUpdated();
        onClose();
      } else {
        toast.error(res.message || "Failed to update department");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error updating department");
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b">
          <h2 className="text-lg font-semibold text-gray-800">Edit Department</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Department Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              className="mt-1 w-full border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Head of Department</label>
            <input
              type="text"
              value={form.head_of_department}
              onChange={(e) => handleChange("head_of_department", e.target.value)}
              className="mt-1 w-full border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
              placeholder="Enter head of department"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Established Date</label>
            <input
              type="date"
              value={form.established || ""}
              onChange={(e) => handleChange("established", e.target.value)}
              className="mt-1 w-full border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => handleChange("description", e.target.value)}
              className="mt-1 w-full border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
              rows={3}
              placeholder="Write a short description..."
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-2 pt-2 border-t">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm border rounded-md hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Updating..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
