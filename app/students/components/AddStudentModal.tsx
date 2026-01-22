"use client";

import { Fragment, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { X } from "lucide-react";
import toast from "react-hot-toast";
import { createStudent } from "@/lib/students";

type TabKey = "personal" | "academic" | "contact";

interface AddStudentModalProps {
  open: boolean;
  onClose: () => void;
  onCreated?: (newStudentId: number) => void;
}

export default function AddStudentModal({
  open,
  onClose,
  onCreated,
}: AddStudentModalProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("personal");
  const [loading, setLoading] = useState(false);

  const initialForm = {
    name: "",
    email: "",
    date_of_birth: "",
    program: "",
    year: "",
    status: "",
    gpa: "",
    phone: "",
    address: "",
    emergency_name: "",
    emergency_email: "",
  };

  const [form, setForm] = useState(() => ({ ...initialForm }));

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const programs = [
    "Bachelor of Theology",
    "Master of Divinity",
    "Master of Theology",
    "PhD in Religious Studies",
    "Certificate in Biblical Studies",
    "Bachelor of Religious Education",
  ];

  const years = ["1st Year", "2nd Year", "3rd Year", "4th Year"];

  const statuses = ["Active", "On Leave", "Suspended", "Alumni", "Withdrawn"];

  const resetAndClose = () => {
    setForm({ ...initialForm });
    setActiveTab("personal");
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  // Required fields validation
  if (
    !form.name.trim() ||
    !form.email.trim() ||
    !form.program ||
    !form.year ||
    !form.status
  ) {
    toast.error("Please fill all required fields.");
    return;
  }

  // GPA validation before submitting
  if (form.gpa && parseFloat(form.gpa) > 4) {
    toast.error("GPA cannot exceed 4.0");
    return;
  }

  setLoading(true);

  try {
    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      program: form.program,
      year: form.year,
      status: form.status,
      gpa: form.gpa ? parseFloat(form.gpa) : null,
      date_of_birth: form.date_of_birth || undefined,
      phone: form.phone || undefined,
      address: form.address || undefined,
      emergency_contact_name: form.emergency_name || undefined,
      emergency_contact_email: form.emergency_email || undefined,
    };

    const res = await createStudent(payload);

    if (res && res.success) {
      toast.success("Student registered successfully!");
      resetAndClose();
     onCreated?.(res.data.id)
    } else {
      toast.error(res?.message || "Failed to register student");
    }
  } catch (err: unknown) {
    let message = "An unexpected error occurred.";
    let errorFields: string[] = [];

    if (err && typeof err === "object" && err !== null) {
      const maybeErr = err as {
        response?: {
          data?: {
            message?: string;
            errors?: Record<string, string[]>;
          };
        };
        message?: string;
      };

      // Collect backend field errors
      if (maybeErr.response?.data?.errors) {
        const fieldErrors = maybeErr.response.data.errors;
        errorFields = Object.keys(fieldErrors);
        message = Object.values(fieldErrors).flat().join(", ");
      } else if (maybeErr.response?.data?.message) {
        message = maybeErr.response.data.message;
      } else if (maybeErr.message) {
        message = maybeErr.message;
      }
    }

    // Switch tab to the first field that has an error
    if (errorFields.length > 0) {
      const firstField = errorFields[0];
      if (["name", "email", "date_of_birth"].includes(firstField)) {
        setActiveTab("personal");
      } else if (["program", "year", "status", "gpa"].includes(firstField)) {
        setActiveTab("academic");
      } else {
        setActiveTab("contact");
      }
    }

    console.error("❌ createStudent error:", message);
    toast.error(message);
  } finally {
    setLoading(false);
  }
};


  return (
    <Transition show={open} as={Fragment}>
      <Dialog
        as="div"
        className="relative z-50"
        onClose={() => (loading ? null : onClose())}
      >
        {/* Backdrop */}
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

        {/* Modal Panel */}
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
            enterTo="opacity-100 translate-y-0 sm:scale-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 translate-y-0 sm:scale-100"
            leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
          >
            <Dialog.Panel className="w-full max-w-2xl rounded-xl bg-white p-6 shadow-lg">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <Dialog.Title className="text-lg font-semibold text-gray-800">
                    Student Registration
                  </Dialog.Title>
                  <p className="text-sm text-gray-500">
                    Enter comprehensive details for the new student
                  </p>
                </div>
                <button
                  onClick={() => {
                    if (!loading) resetAndClose();
                  }}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Tabs */}
              <div className="flex gap-2 border-b pb-3 mb-4">
                {[
                  { key: "personal", label: "Personal Information" },
                  { key: "academic", label: "Academic Details" },
                  { key: "contact", label: "Contact & Emergency" },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key as TabKey)}
                    className={`px-3 py-2 text-sm font-medium border-b-2 ${
                      activeTab === tab.key
                        ? "border-blue-600 text-blue-600"
                        : "border-transparent text-gray-600 hover:text-blue-600"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {activeTab === "personal" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Full Name *
                      </label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                        placeholder="Enter full name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Date of Birth
                      </label>
                      <input
                        name="date_of_birth"
                        type="date"
                        value={form.date_of_birth}
                        onChange={handleChange}
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Email *
                      </label>
                      <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                        placeholder="student@example.com"
                      />
                    </div>
                  </div>
                )}

                {/* ACADEMIC TAB */}
                {activeTab === "academic" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Program *
                      </label>
                      <select
                        name="program"
                        value={form.program}
                        onChange={handleChange}
                        required
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 bg-white"
                      >
                        <option value="">Select program</option>
                        {programs.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Year *
                      </label>
                      <select
                        name="year"
                        value={form.year}
                        onChange={handleChange}
                        required
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 bg-white"
                      >
                        <option value="">Select year</option>
                        {years.map((y) => (
                          <option key={y} value={y}>
                            {y}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Status *
                      </label>
                      <select
                        name="status"
                        value={form.status}
                        onChange={handleChange}
                        required
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 bg-white"
                      >
                        <option value="">Select status</option>
                        {statuses.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>

                   <div>
  <label className="block text-sm font-medium text-gray-700">
    GPA
  </label>
  <input
    name="gpa"
    type="number"
    step="0.01"
    min="0"
    max="4"
    value={form.gpa}
    onChange={(e) => {
      const value = parseFloat(e.target.value);
      if (isNaN(value) || value <= 4) {
        setForm((prev) => ({ ...prev, gpa: e.target.value }));
      } else {
        toast.error("GPA cannot exceed 4.0");
      }
    }}
    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
    placeholder="e.g., 3.8"
  />
</div>

                  </div>
                )}

                {/* CONTACT TAB */}
                {activeTab === "contact" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Phone
                      </label>
                      <input
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                        placeholder="0909090909"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Address
                      </label>
                      <textarea
                        name="address"
                        value={form.address}
                        onChange={handleChange}
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                        rows={2}
                        placeholder="Street, City, Country"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Emergency Contact Name
                      </label>
                      <input
                        name="emergency_name"
                        value={form.emergency_name}
                        onChange={handleChange}
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                        placeholder=""
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Emergency Contact Email
                      </label>
                      <input
                        name="emergency_email"
                        type="email"
                        value={form.emergency_email}
                        onChange={handleChange}
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                        placeholder="jane@example.com"
                      />
                    </div>
                  </div>
                )}

                {/* Footer */}
                <div className="flex justify-end gap-3 pt-4 border-t">
                  <button
                    type="button"
                    onClick={() => {
                      if (!loading) resetAndClose();
                    }}
                    className="rounded-md border px-3 py-2 text-sm hover:bg-gray-50"
                    disabled={loading}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-md bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700 disabled:opacity-60"
                    disabled={loading}
                  >
                    {loading ? "Registering..." : "Register Student"}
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
