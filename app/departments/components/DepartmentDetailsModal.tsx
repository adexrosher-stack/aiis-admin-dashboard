"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Pencil } from "lucide-react";
import { Department } from "@/lib/department";

interface DepartmentDetailsModalProps {
  open: boolean;
  onClose: () => void;
  department: Department | null;
  onEdit: () => void;
}

export default function DepartmentDetailsModal({
  open,
  onClose,
  department,
  onEdit,
}: DepartmentDetailsModalProps) {
  if (!open || !department) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md relative"
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X size={20} />
            </button>

            {/* Header */}
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Department Details
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-500">Department ID:</span>
                <span className="font-medium text-gray-800">{department.id}</span>
              </div>

              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-500">Name:</span>
                <span className="font-medium text-gray-800">{department.name}</span>
              </div>

              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-500">Head of Department:</span>
                <span className="font-medium text-gray-800">
                  {department.head_of_department || "-"}
                </span>
              </div>

              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-500">Established:</span>
                <span className="font-medium text-gray-800">
                  {department.established
                    ? new Date(department.established).toLocaleDateString()
                    : "-"}
                </span>
              </div>

              <div className="border-b pb-2">
                <span className="block text-gray-500 mb-1">Description:</span>
                <p className="text-gray-700 text-sm whitespace-pre-line">
                  {department.description || "No description available."}
                </p>
              </div>

              <div className="flex justify-between pt-2 text-gray-600 text-sm">
                <span>Created:</span>
                <span>
                  {department.created_at
                    ? new Date(department.created_at).toLocaleDateString()
                    : "-"}
                </span>
              </div>

              <div className="flex justify-between text-gray-600 text-sm">
                <span>Last Updated:</span>
                <span>
                  {department.updated_at
                    ? new Date(department.updated_at).toLocaleDateString()
                    : "-"}
                </span>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-6 flex justify-end">
              <button
                onClick={onEdit}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
              >
                <Pencil size={16} /> Edit Department
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
