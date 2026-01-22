"use client";

import { Fragment, useEffect, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { X } from "lucide-react";
import toast from "react-hot-toast";
import { createBoardMember, checkBoardMemberOrderExists } from "@/lib/boardMember"; // Import checkBoardOrderExists

interface AddBoardModalProps {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
}

export default function AddBoardModal({
  open,
  onClose,
  onCreated,
}: AddBoardModalProps) {
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [degrees, setDegrees] = useState("");
  const [order, setOrder] = useState<number | "">("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);

  // Cleanup preview URL and reset form when modal is closed or opened
  useEffect(() => {
    if (!open) {
      // Reset the form when the modal is closed
      setName("");
      setTitle("");
      setDegrees("");
      setOrder("");
      setImage(null);
      setPreview(null);
      setOrderError(null);
    }
  }, [open]);

  // Cleanup preview URL
  useEffect(() => {
    if (!image) {
      setPreview(null);
      return;
    }

    const url = URL.createObjectURL(image);
    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [image]);

  if (!open) return null;

  const submit = async () => {
  if (!name.trim()) {
    toast.error("Name is required");
    return;
  }

  const orderNumber = Number(order);
  if (order === "" || isNaN(orderNumber)) {
    toast.error("Order must be a valid number");
    return;
  }

  try {
    setLoading(true);

    // ✅ CHECK ORDER FIRST (THIS WAS MISSING)
    const exists = await checkBoardMemberOrderExists(orderNumber);

    if (exists) {
      setOrderError("This order code is already in use choose different one.");
      setLoading(false);
      return;
    } else {
      setOrderError(null);
    }

    const fd = new FormData();
    fd.append("name", name);
    fd.append("type", "board");
    fd.append("order", orderNumber.toString());

    if (title) fd.append("title", title);
    if (degrees) fd.append("degrees", degrees);
    if (image) fd.append("image", image);

    await createBoardMember(fd);

    toast.success("Board member added");
    onClose();
    onCreated();
  } catch (error) {
    console.error(error);
    toast.error("Failed to create board member");
  } finally {
    setLoading(false);
  }
};


  return (
    <Transition show={open} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <div className="fixed inset-0 bg-black/30" />

        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="w-full max-w-xl bg-white rounded-xl p-6 shadow-lg">
            {/* HEADER */}
            <div className="flex justify-between mb-4">
              <h3 className="text-lg font-semibold">Add Board Member</h3>
              <button onClick={onClose}>
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4">
              {/* IMAGE PREVIEW */}
              <div className="flex justify-center">
                <div className="w-32 h-32 rounded-lg border bg-gray-100 overflow-hidden flex items-center justify-center">
                  {preview ? (
                    <img
                      src={preview}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-xs text-gray-500">Image Preview</span>
                  )}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Full Name</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full border rounded-md px-3 py-2"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Title</label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Title"
                  className="w-full border rounded-md px-3 py-2"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Degrees</label>
                <textarea
                  value={degrees}
                  onChange={(e) => setDegrees(e.target.value)}
                  placeholder="Degrees"
                  rows={3}
                  className="w-full border rounded-md px-3 py-2"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Order</label>
              <input
  type="number"
  min={1}
  value={order}
  onChange={(e) =>
    setOrder(e.target.value === "" ? "" : Number(e.target.value))
  }
  placeholder="Display Order"
  className="w-full border rounded-md px-3 py-2"
/>

                {orderError && <p className="text-red-500 text-sm">{orderError}</p>}
              </div>

              <div>
                <label className="text-sm font-medium">Profile Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImage(e.target.files?.[0] ?? null)}
                  className="mt-1 w-full text-sm"
                />
              </div>
            </div>

            {/* FOOTER */}
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={onClose} className="px-3 py-2 border rounded-md">
                Cancel
              </button>
              <button
                disabled={loading}
                onClick={submit}
                className="px-4 py-2 bg-blue-600 text-white rounded-md disabled:opacity-60"
              >
                {loading ? "Saving..." : "Save"}
              </button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </Transition>
  );
}
