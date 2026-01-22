"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { X } from "lucide-react";
import toast from "react-hot-toast";

import {
  BoardMember,
  getBoardMembers,
  updateBoardMember,
  swapBoardOrder,
} from "@/lib/boardMember";

interface EditBoardModalProps {
  open: boolean;
  onClose: () => void;
  onUpdated?: () => void;
  board: BoardMember;
}

interface FormState {
  name: string;
  title: string;
  degrees: string;
  swapWithId: string;
  image: File | null;
}

export default function EditBoardModal({
  open,
  onClose,
  onUpdated,
  board,
}: EditBoardModalProps) {
  const [form, setForm] = useState<FormState>({
    name: "",
    title: "",
    degrees: "",
    swapWithId: "",
    image: null,
  });

  const [boardMembers, setBoardMembers] = useState<BoardMember[]>([]);
  const [loading, setLoading] = useState(false);

  /* ================= LOAD ================= */

  useEffect(() => {
    if (!board) return;

    setForm({
      name: board.name,
      title: board.title ?? "",
      degrees: board.degrees ?? "",
      swapWithId: "",
      image: null,
    });
  }, [board]);

  useEffect(() => {
    if (!open) return;

    getBoardMembers()
      .then(setBoardMembers)
      .catch(() => toast.error("Failed to load board members"));
  }, [open]);

  /* ================= HELPERS ================= */

  const selectedSwapBoard = useMemo(
    () =>
      boardMembers.find(
        (b) => String(b.id) === form.swapWithId
      ),
    [form.swapWithId, boardMembers]
  );

  const isSameOrder =
    selectedSwapBoard &&
    selectedSwapBoard.order === board.order;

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
    setForm((prev) => ({
      ...prev,
      image: e.target.files?.[0] ?? null,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isSameOrder) {
      toast.error("Cannot swap with the same order");
      return;
    }

    try {
      setLoading(true);

      /* 1️⃣ Update board member info */
      const data = new FormData();
      data.append("name", form.name);
      data.append("type", "board");

      if (form.title) data.append("title", form.title);
      if (form.degrees) data.append("degrees", form.degrees);
      if (form.image) data.append("image", form.image);

      await updateBoardMember(board.id, data);

      /* 2️⃣ Swap order */
      if (form.swapWithId) {
        await swapBoardOrder(
          board.id,
          Number(form.swapWithId)
        );
      }

      toast.success("Board member updated");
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
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <div className="fixed inset-0 bg-black/30" />

        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="w-full max-w-lg rounded-xl bg-white p-6">
            <div className="flex justify-between mb-4">
              <h3 className="text-lg font-semibold">
                Edit Board Member
              </h3>
              <button onClick={onClose}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full border rounded-md px-3 py-2"
                required
              />

              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                className="w-full border rounded-md px-3 py-2"
              />

              <textarea
                name="degrees"
                value={form.degrees}
                onChange={handleChange}
                rows={3}
                className="w-full border rounded-md px-3 py-2"
              />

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

                  {boardMembers
                    .filter((b) => b.id !== board.id)
                    .map((b) => (
                      <option
                        key={b.id}
                        value={b.id}
                        disabled={b.order === board.order}
                      >
                        {b.name} (Order {b.order})
                        {b.order === board.order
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

              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
              />

              <div className="flex justify-end gap-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-3 py-2 border rounded-md"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={loading || !!isSameOrder}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md disabled:opacity-60"
                >
                  {loading ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </Dialog.Panel>
        </div>
      </Dialog>
    </Transition>
  );
}
