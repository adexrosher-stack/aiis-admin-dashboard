"use client";

import { Fragment, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { X, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { addLecturer } from "@/lib/lecturer";

export interface LecturerForm {
  name: string;
  email: string;
  phone?: string;
  department?: string;
  faculty?: string;
  status: "Active" | "On Leave" | "Retired";
  hired_date?: string;
  address?: string;
}

interface AddLecturerModalProps {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
}

export default function AddLecturerModal({
  open,
  onClose,
  onCreated,
}: AddLecturerModalProps) {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<LecturerForm>({
    name: "",
    email: "",
    phone: "",
    department: "",
    faculty: "",
    status: "Active",
    hired_date: "",
    address: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      toast.error("Name and email are required");
      return;
    }

    try {
      setLoading(true);
      const res = await addLecturer({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone || undefined,
        department: form.department || undefined,
        faculty: form.faculty || undefined,
        status: form.status,
        hired_date: form.hired_date || undefined,
        address: form.address || undefined,
      });
      if (res.success) {
        toast.success("Lecturer added");
        onCreated();
        onClose();
        setForm({
          name: "",
          email: "",
          phone: "",
          department: "",
          faculty: "",
          status: "Active",
          hired_date: "",
          address: "",
        });
      } else {
        toast.error(res.message || "Failed to add lecturer");
      }
    } catch (err) {
      toast.error("Error adding lecturer");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Transition show={open} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={() => (loading ? undefined : onClose())}>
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

        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-200"
            enterFrom="opacity-0 translate-y-4"
            enterTo="opacity-100 translate-y-0"
            leave="ease-in duration-150"
            leaveFrom="opacity-100 translate-y-0"
            leaveTo="opacity-0 translate-y-4"
          >
            <Dialog.Panel className="w-full max-w-md rounded-2xl bg-white p-6 shadow-lg">
              <div className="flex justify-between items-center mb-4">
                <Dialog.Title className="text-lg font-semibold">Add Lecturer</Dialog.Title>
                <button
                  onClick={() => {
                    if (!loading) onClose();
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                  <label className="text-sm text-gray-600">Full name</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="mt-1 w-full px-3 py-2 border rounded-md"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-600">Email</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="mt-1 w-full px-3 py-2 border rounded-md"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm text-gray-600">Department</label>
                    <input
                      name="department"
                      value={form.department}
                      onChange={handleChange}
                      className="mt-1 w-full px-3 py-2 border rounded-md"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Faculty</label>
                    <input
                      name="faculty"
                      value={form.faculty}
                      onChange={handleChange}
                      className="mt-1 w-full px-3 py-2 border rounded-md"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm text-gray-600">Phone</label>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      className="mt-1 w-full px-3 py-2 border rounded-md"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Status</label>
                    <select
                      name="status"
                      value={form.status}
                      onChange={handleChange}
                      className="mt-1 w-full px-3 py-2 border rounded-md bg-white"
                    >
                      <option>Active</option>
                      <option>On Leave</option>
                      <option>Retired</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-sm text-gray-600">Hired Date</label>
                  <input
                    name="hired_date"
                    type="date"
                    value={form.hired_date}
                    onChange={handleChange}
                    className="mt-1 w-full px-3 py-2 border rounded-md"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-600">Address</label>
                  <input
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    className="mt-1 w-full px-3 py-2 border rounded-md"
                  />
                </div>

                <div className="flex justify-end pt-4 border-t">
                  <button
                    type="button"
                    onClick={() => {
                      if (!loading) onClose();
                    }}
                    className="px-3 py-2 rounded-md border"
                    disabled={loading}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="ml-3 px-4 py-2 rounded-md bg-blue-600 text-white"
                    disabled={loading}
                  >
                    {loading ? <Loader2 className="animate-spin inline-block" size={16} /> : "Save"}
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
