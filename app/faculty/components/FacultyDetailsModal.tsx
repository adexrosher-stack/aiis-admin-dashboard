"use client";

import { Fragment, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { X, Edit } from "lucide-react";
import { Faculty } from "@/lib/faculty";

type TabKey = "professional";

interface FacultyDetailsModalProps {
  open: boolean;
  onClose: () => void;
  faculty: Faculty;
  onEdit: (faculty: Faculty) => void; // ✅ NEW
}

export default function FacultyDetailsModal({
  open,
  onClose,
  faculty,
  onEdit,
}: FacultyDetailsModalProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("professional");

  if (!open) return null;

  return (
    <Transition show={open} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child as={Fragment}>
          <div className="fixed inset-0 bg-black/30" />
        </Transition.Child>

        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Transition.Child as={Fragment}>
            <Dialog.Panel className="w-full max-w-3xl rounded-xl bg-white p-6 shadow-lg">
              {/* HEADER */}
              <div className="flex justify-between items-start mb-4">
                <div>
                  <Dialog.Title className="text-lg font-semibold text-gray-800">
                    Faculty Details
                  </Dialog.Title>
                  <p className="text-sm text-gray-500">
                    Faculty member information
                  </p>
                </div>

                <button
                  onClick={onClose}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X size={18} />
                </button>
              </div>

              {/* PROFILE */}
              <div className="flex flex-col sm:flex-row gap-6 mb-6 border-b pb-6">
                {/* IMAGE PREVIEW – WEBSITE STYLE */}
                <div className="w-full sm:w-48">
                  <div className="aspect-[3/4] rounded-xl overflow-hidden bg-gray-100">
                    {faculty.image_url ? (
                      <img
                        src={faculty.image_url}
                        alt={faculty.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-sm text-gray-400">
                        No Image
                      </div>
                    )}
                  </div>
                </div>

                {/* INFO */}
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {faculty.name}
                  </h3>

                  {faculty.title && (
                    <p className="text-sm text-gray-500 mt-1">
                      {faculty.title}
                    </p>
                  )}

                  <p className="text-xs text-gray-400 mt-2">
                    ID: {faculty.id}
                  </p>
                </div>
              </div>

              {/* TABS */}
              <div className="mb-4 flex gap-2">
                <button
                  onClick={() => setActiveTab("professional")}
                  className={`px-4 py-2 rounded-md text-sm ${
                    activeTab === "professional"
                      ? "bg-blue-100 text-blue-700"
                      : "text-gray-600 hover:text-blue-700"
                  }`}
                >
                  Professional
                </button>
              </div>

              {/* TAB CONTENT */}
              <div className="text-sm text-gray-800">
                {activeTab === "professional" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <p className="text-gray-500">Full Name</p>
                      <p className="font-medium">{faculty.name}</p>
                    </div>

                    <div>
                      <p className="text-gray-500">Title</p>
                      <p className="font-medium">{faculty.title ?? "—"}</p>
                    </div>

                    <div className="sm:col-span-2">
                      <p className="text-gray-500">Degrees</p>
                      <p className="font-medium whitespace-pre-line">
                        {faculty.degrees ?? "—"}
                      </p>
                    </div>

                    <div>
                      <p className="text-gray-500">Display Order</p>
                      <p className="font-medium">{faculty.order ?? "—"}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* FOOTER */}
              <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
                <button
                  className="px-3 py-2 border rounded-md text-sm"
                  onClick={onClose}
                >
                  Close
                </button>

                {/* ✅ EDIT BUTTON */}
                <button
                  onClick={() => {
                    onClose();
                    onEdit(faculty);
                  }}
                  className="flex items-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-sm"
                >
                  <Edit size={14} />
                  Edit
                </button>
              </div>
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  );
}
