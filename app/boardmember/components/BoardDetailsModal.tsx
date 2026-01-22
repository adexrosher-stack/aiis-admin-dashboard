"use client";

import { Fragment } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { X, Edit } from "lucide-react";
import { BoardMember } from "@/lib/boardMember";

interface BoardDetailsModalProps {
  open: boolean;
  onClose: () => void;
  board: BoardMember;
  onEdit: (board: BoardMember) => void;
}

export default function BoardDetailsModal({
  open,
  onClose,
  board,
  onEdit,
}: BoardDetailsModalProps) {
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
                    Board Member Details
                  </Dialog.Title>
                  <p className="text-sm text-gray-500">
                    Board member information
                  </p>
                </div>

                <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                  <X size={18} />
                </button>
              </div>

              {/* PROFILE */}
              <div className="flex gap-6 border-b pb-4 mb-4">
                {/* IMAGE PREVIEW (card-like) */}
                <div className="w-40 h-48 rounded-lg bg-gray-100 overflow-hidden border">
                  {board.image_url ? (
                    <img
                      src={board.image_url}
                      alt={board.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-sm text-gray-500">
                      No Image
                    </div>
                  )}
                </div>

                <div className="flex-1">
                  <h3 className="text-xl font-semibold">{board.name}</h3>
                  {board.title && (
                    <p className="text-sm text-gray-500 mt-1">
                      {board.title}
                    </p>
                  )}

                  <p className="text-xs text-gray-400 mt-2">
                    ID: {board.id}
                  </p>

                  <div className="mt-4">
                    <p className="text-gray-500 text-sm">Degrees</p>
                    <p className="font-medium whitespace-pre-line">
                      {board.degrees ?? "—"}
                    </p>
                  </div>

                  <div className="mt-3">
                    <p className="text-gray-500 text-sm">Display Order</p>
                    <p className="font-medium">
                      {board.order ?? "—"}
                    </p>
                  </div>
                </div>
              </div>

              {/* FOOTER */}
              <div className="flex justify-between items-center pt-4">
                <button
                  onClick={onClose}
                  className="px-3 py-2 border rounded-md text-sm"
                >
                  Close
                </button>

                <button
                  onClick={() => {
                    onClose();
                    onEdit(board);
                  }}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-sm"
                >
                  <Edit size={16} />
                  Edit Board Member
                </button>
              </div>
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  );
}
