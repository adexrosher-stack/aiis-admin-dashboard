"use client";

import { Fragment, useEffect, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { X } from "lucide-react";
import toast from "react-hot-toast";
import { createFaculty, checkFacultyOrderExists } from "@/lib/faculty"; // Import checkOrderExists function

interface AddFacultyModalProps {
  open: boolean;
  onClose: () => void;
  onCreated?: () => void;
}

interface FormState {
  name: string;
  title: string;
  degrees: string;
  order: number | string;  // Ensure it's number or string
  image: File | null;
}

export default function AddFacultyModal({
  open,
  onClose,
  onCreated,
}: AddFacultyModalProps) {
  const [form, setForm] = useState<FormState>({
    name: "",
    title: "",
    degrees: "",
    order: "",  // Default to empty string
    image: null,
  });

  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);

  // Image preview logic
  useEffect(() => {
    if (!form.image) {
      setPreview(null);
      return;
    }

    const url = URL.createObjectURL(form.image);
    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [form.image]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setForm((prev) => ({ ...prev, image: file }));
  };

  const resetAndClose = () => {
    setForm({
      name: "",
      title: "",
      degrees: "",
      order: "",  // Reset to an empty string
      image: null,
    });
    setPreview(null);
    setOrderError(null); // Reset the error message
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim()) {
      toast.error("Name is required");
      return;
    }

    if (form.order === "" || form.order === null) {
      toast.error("Order code is required");
      return;
    }

    // Ensure order is treated as a number
    const orderValue = typeof form.order === "string" ? Number(form.order) : form.order;

    // Check if the order code already exists in the database
    try {
      const orderExists = await checkFacultyOrderExists(orderValue);

      if (orderExists) {
        setOrderError("This order code is already in use. Please choose a different one.");
        return;
      } else {
        setOrderError(null); // Clear the error if the order is unique
      }

      setLoading(true);

      const data = new FormData();
      data.append("name", form.name);
      data.append("type", "faculty");

      if (form.title) data.append("title", form.title);
      if (form.degrees) data.append("degrees", form.degrees);
      data.append("order", String(orderValue)); // Ensure the order is appended as a string
      if (form.image) data.append("image", form.image);

      await createFaculty(data);

      toast.success("Faculty added successfully");
      resetAndClose();
      onCreated?.();
    } catch (error) {
      console.error(error);
      toast.error("Failed to add faculty");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Transition show={open} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={resetAndClose}>
        <div className="fixed inset-0 bg-black/30" />

        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="w-full max-w-lg rounded-xl bg-white p-6 shadow-lg">
            {/* HEADER */}
            <div className="flex justify-between items-center mb-4">
              <Dialog.Title className="text-lg font-semibold">Add Faculty</Dialog.Title>
              <button onClick={resetAndClose}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* IMAGE PREVIEW */}
              <div className="flex justify-center mb-4">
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
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="mt-1 w-full border rounded-md px-3 py-2"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Title</label>
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  className="mt-1 w-full border rounded-md px-3 py-2"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Degrees</label>
                <textarea
                  name="degrees"
                  value={form.degrees}
                  onChange={handleChange}
                  rows={3}
                  className="mt-1 w-full border rounded-md px-3 py-2"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Order</label>
            <input
  type="number"
  name="order"
  min={1}
  value={form.order}
  onChange={handleChange}
  className="mt-1 w-full border rounded-md px-3 py-2"
/>

                {orderError && <p className="text-red-500 text-sm">{orderError}</p>}
              </div>

              <div>
                <label className="text-sm font-medium">Profile Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="mt-1 w-full text-sm"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-3 py-2 border rounded-md text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm disabled:opacity-60"
                >
                  {loading ? "Saving..." : "Save"}
                </button>
              </div>
            </form>
          </Dialog.Panel>
        </div>
      </Dialog>
    </Transition>
  );
}
