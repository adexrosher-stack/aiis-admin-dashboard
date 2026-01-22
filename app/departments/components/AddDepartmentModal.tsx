"use client";

import { useState } from "react";
import { Department, createDepartment } from "@/lib/department";
import toast from "react-hot-toast";
import { X } from "lucide-react";

interface AddDepartmentModalProps {
  open: boolean;
  onClose: () => void;
  onCreated: () => Promise<void> | void;
}

export default function AddDepartmentModal({
  open,
  onClose,
  onCreated,
}: AddDepartmentModalProps) {
  const [form, setForm] = useState<Partial<Department>>({});
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const handleChange = <K extends keyof Department>(
    key: K,
    value: Department[K]
  ) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await createDepartment(form);
      if (res.success) {
        toast.success("Department created successfully");
        onCreated();
        onClose();
      } else {
        toast.error(res.message || "Failed to create department");
      }
    } catch (error) {
      console.error(error);
      toast.error("Error creating department");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-lg rounded-lg shadow-lg p-6 relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
        >
          <X size={18} />
        </button>

        <h2 className="text-xl font-semibold mb-4">Add Department</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Department Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Department Name
            </label>
            <input
              type="text"
              value={form.name || ""}
              onChange={(e) => handleChange("name", e.target.value)}
              className="w-full border rounded-md px-3 py-2 mt-1 text-sm"
              required
            />
          </div>

          {/* Head of Department */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Head of Department
            </label>
            <input
              type="text"
              value={form.head_of_department || ""}
              onChange={(e) =>
                handleChange("head_of_department", e.target.value)
              }
              className="w-full border rounded-md px-3 py-2 mt-1 text-sm"
            />
          </div>

          {/* Established Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Established Date
            </label>
            <input
              type="date"
              value={form.established || ""}
              onChange={(e) => handleChange("established", e.target.value)}
              className="w-full border rounded-md px-3 py-2 mt-1 text-sm"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              value={form.description || ""}
              onChange={(e) => handleChange("description", e.target.value)}
              className="w-full border rounded-md px-3 py-2 mt-1 text-sm"
              rows={3}
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded-md text-sm text-gray-700 hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Saving..." : "Add Department"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
