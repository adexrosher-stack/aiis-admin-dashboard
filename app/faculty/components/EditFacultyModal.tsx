"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { X } from "lucide-react";
import toast from "react-hot-toast";

import {
  Faculty,
  getFaculties,
  updateFaculty,
  swapFacultyOrder,
} from "@/lib/faculty";

interface EditFacultyModalProps {
  open: boolean;
  onClose: () => void;
  onUpdated?: () => void;
  faculty: Faculty;
}

interface FormState {
  name: string;
  title: string;
  degrees: string;
  swapWithId: string;
  image: File | null;
}

export default function EditFacultyModal({
  open,
  onClose,
  onUpdated,
  faculty,
}: EditFacultyModalProps) {
  const [form, setForm] = useState<FormState>({
    name: "",
    title: "",
    degrees: "",
    swapWithId: "",
    image: null,
  });

  const [faculties, setFaculties] = useState<Faculty[]>([]);
  const [loading, setLoading] = useState(false);

  /* ================= LOAD DATA ================= */

  useEffect(() => {
    if (!faculty) return;

    setForm({
      name: faculty.name,
      title: faculty.title ?? "",
      degrees: faculty.degrees ?? "",
      swapWithId: "",
      image: null,
    });
  }, [faculty]);

  useEffect(() => {
    if (!open) return;

    getFaculties()
      .then(setFaculties)
      .catch(() => toast.error("Failed to load faculty list"));
  }, [open]);

  /* ================= HELPERS ================= */

  const selectedSwapFaculty = useMemo(
    () =>
      faculties.find(
        (f) => String(f.id) === form.swapWithId
      ),
    [form.swapWithId, faculties]
  );

  const isSameOrder =
    selectedSwapFaculty &&
    selectedSwapFaculty.order === faculty.order;

  /* ================= HANDLERS ================= */

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0] ?? null;
    setForm((prev) => ({ ...prev, image: file }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isSameOrder) {
      toast.error("Cannot swap with the same order");
      return;
    }

    try {
      setLoading(true);

      /* 1️⃣ Update faculty info */
      const data = new FormData();
      data.append("name", form.name);
      data.append("type", "faculty");

      if (form.title) data.append("title", form.title);
      if (form.degrees) data.append("degrees", form.degrees);
      if (form.image) data.append("image", form.image);

      await updateFaculty(faculty.id, data);

      /* 2️⃣ Swap order */
      if (form.swapWithId) {
        await swapFacultyOrder(
          faculty.id,
          Number(form.swapWithId)
        );
      }

      toast.success("Faculty updated");
      onUpdated?.();
      onClose();
    } catch (err) {
      console.error(err);
      toast.error("Update failed");
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  /* ================= UI ================= */

  return (
    <Transition show={open} as={Fragment}>
      <Dialog
        as="div"
        className="relative z-50"
        onClose={onClose}
      >
        <Transition.Child as={Fragment}>
          <div className="fixed inset-0 bg-black/30" />
        </Transition.Child>

        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Transition.Child as={Fragment}>
            <Dialog.Panel className="w-full max-w-lg rounded-xl bg-white p-6 shadow-lg">
              <div className="flex justify-between items-center mb-4">
                <Dialog.Title className="text-lg font-semibold">
                  Edit Faculty
                </Dialog.Title>
                <button onClick={onClose}>
                  <X size={18} />
                </button>
              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                {/* NAME */}
                <div>
                  <label className="text-sm font-medium">
                    Full Name
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="mt-1 w-full border rounded-md px-3 py-2"
                  />
                </div>

                {/* TITLE */}
                <div>
                  <label className="text-sm font-medium">
                    Title
                  </label>
                  <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    className="mt-1 w-full border rounded-md px-3 py-2"
                  />
                </div>

                {/* DEGREES */}
                <div>
                  <label className="text-sm font-medium">
                    Degrees
                  </label>
                  <textarea
                    name="degrees"
                    value={form.degrees}
                    onChange={handleChange}
                    rows={3}
                    className="mt-1 w-full border rounded-md px-3 py-2"
                  />
                </div>

                {/* 🔁 SWAP ORDER */}
                <div>
                  <label className="text-sm font-medium">
                    Swap Order With
                  </label>

                  <select
                    name="swapWithId"
                    value={form.swapWithId}
                    onChange={handleChange}
                    className="mt-1 w-full border rounded-md px-3 py-2"
                  >
                    <option value="">— No swap —</option>

                    {faculties
                      .filter(
                        (f) => f.id !== faculty.id
                      )
                      .map((f) => (
                        <option
                          key={f.id}
                          value={f.id}
                          disabled={
                            f.order === faculty.order
                          }
                        >
                          {f.name} (Order {f.order})
                          {f.order === faculty.order
                            ? " — same order"
                            : ""}
                        </option>
                      ))}
                  </select>

                  {isSameOrder && (
                    <p className="text-xs text-red-500 mt-1">
                      You cannot swap with the same order
                    </p>
                  )}
                </div>

                {/* IMAGE */}
                <div>
                  <label className="text-sm font-medium">
                    Replace Image
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="mt-1 w-full text-sm"
                  />
                </div>

                {/* ACTIONS */}
                <div className="flex justify-end gap-3 pt-4 border-t">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-3 py-2 border rounded-md text-sm"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={loading || !!isSameOrder}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm disabled:opacity-60"
                  >
                    {loading
                      ? "Saving..."
                      : "Save Changes"}
                  </button>
                </div>
              </form>
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  );
}
