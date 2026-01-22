"use client";

import { Fragment } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { X, Mail, Phone, MapPin, Calendar, UserRound } from "lucide-react";
import { Lecturer } from "./EditLecturerModal";

interface LecturerDetailsModalProps {
  open: boolean;
  onClose: () => void;
  lecturer: Lecturer | null;
}

export default function LecturerDetailsModal({
  open,
  onClose,
  lecturer,
}: LecturerDetailsModalProps) {
  if (!lecturer) return null;

  return (
    <Transition show={open} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-150"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/30" />
        </Transition.Child>

        <div className="fixed inset-0 flex items-center justify-center p-4 overflow-y-auto">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-200"
            enterFrom="opacity-0 translate-y-4"
            enterTo="opacity-100 translate-y-0"
            leave="ease-in duration-150"
            leaveFrom="opacity-100 translate-y-0"
            leaveTo="opacity-0 translate-y-4"
          >
            <Dialog.Panel className="w-full max-w-2xl bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex justify-between items-start border-b pb-3">
                <div>
                  <Dialog.Title className="text-lg font-semibold">Lecturer Details</Dialog.Title>
                  <p className="text-sm text-gray-500">Overview of lecturer profile</p>
                </div>
                <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                  <X size={20} />
                </button>
              </div>

              <div className="flex flex-col md:flex-row gap-6 mt-6">
                <div className="md:w-1/3 flex flex-col items-center text-center border-r pr-6">
                  <div className="w-28 h-28 rounded-full bg-blue-100 flex items-center justify-center">
                    <UserRound size={48} className="text-blue-600" />
                  </div>
                  <h3 className="mt-3 text-lg font-semibold">{lecturer.name}</h3>
                  <p className="text-sm text-gray-500">{lecturer.department || "—"}</p>
                </div>

                <div className="md:w-2/3 text-sm text-gray-700 space-y-2">
                  <p className="flex items-center gap-2"><Mail size={14} /> {lecturer.email}</p>
                  <p className="flex items-center gap-2"><Phone size={14} /> {lecturer.phone || "N/A"}</p>
                  <p className="flex items-center gap-2"><MapPin size={14} /> {lecturer.address || "N/A"}</p>
                  <p className="flex items-center gap-2"><Calendar size={14} /> Hired: {lecturer.hired_date || "N/A"}</p>
                  <p><strong>Status:</strong> {lecturer.status}</p>
                  <p><strong>Faculty:</strong> {lecturer.faculty || "N/A"}</p>
                </div>
              </div>

              <div className="flex justify-end mt-6 border-t pt-4">
                <button onClick={onClose} className="px-4 py-2 rounded-md border">Close</button>
              </div>
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  );
}
