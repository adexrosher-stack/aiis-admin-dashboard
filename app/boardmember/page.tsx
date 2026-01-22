"use client";

import { useEffect, useState } from "react";
import { MoreVertical, Plus, Eye, Edit, Trash } from "lucide-react";
import toast from "react-hot-toast";

import {
  getBoardMembers,
  deleteBoardMember,
  BoardMember,
} from "@/lib/boardMember";

import AddBoardModal from "./components/AddBoardModal";
import EditBoardModal from "./components/EditBoardModal";
import BoardDetailsModal from "./components/BoardDetailsModal";

export default function BoardPage() {
  const [board, setBoard] = useState<BoardMember[]>([]);
  const [loading, setLoading] = useState(true);

  const [addOpen, setAddOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  const [selectedBoard, setSelectedBoard] =
    useState<BoardMember | null>(null);

  const [boardToEdit, setBoardToEdit] =
    useState<BoardMember | null>(null);

  const [menuOpenId, setMenuOpenId] =
    useState<number | null>(null);

  /* ================= Fetch ================= */

const fetchData = async () => {
  try {
    setLoading(true);
    const data = await getBoardMembers();

    setBoard(
      data.sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    );
  } catch {
    toast.error("Failed to load board members");
  } finally {
    setLoading(false);
  }
};


  useEffect(() => {
    fetchData();
  }, []);

  /* ================= Actions ================= */

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this board member?")) return;

    try {
      await deleteBoardMember(id);
      toast.success("Board member deleted");
      fetchData();
    } catch {
      toast.error("Delete failed");
    }
  };

  /* ================= UI ================= */

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800">
            Board Management
          </h2>
          <p className="text-sm text-gray-500">
            Manage board members
          </p>
        </div>

        <button
          onClick={() => setAddOpen(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm shadow-sm"
        >
          <Plus size={16} /> Add Board Member
        </button>
      </div>

      {/* Table */}
      <div className="bg-white border rounded-xl shadow-sm overflow-visible">
        <table className="min-w-full text-sm">
       <thead className="bg-white border-b">

            <tr>
              {["Order", "Name", "Title", "Degrees", "Actions"].map((h) => (
                <th
                  key={h}
                  className="px-4 py-2 text-left text-gray-600 font-medium"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} className="text-center py-6">
                  Loading...
                </td>
              </tr>
            ) : board.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-6 text-gray-500">
                  No board members found
                </td>
              </tr>
            ) : (
              board.map((b) => (
                <tr
                  key={b.id}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="px-4 py-2">
                    {b.order ?? "-"}
                  </td>

                  <td className="px-4 py-2 flex items-center gap-3">
                    {b.image_url && (
                      <img
                        src={b.image_url}
                        alt={b.name}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                    )}
                    <span className="font-medium">{b.name}</span>
                  </td>

                  <td className="px-4 py-2">
                    {b.title ?? "-"}
                  </td>

                  <td className="px-4 py-2 text-gray-600">
                    {b.degrees ?? "-"}
                  </td>

                  <td className="px-4 py-2 relative">
                    <button
                      onClick={() =>
                        setMenuOpenId(
                          menuOpenId === b.id ? null : b.id
                        )
                      }
                    >
                      <MoreVertical size={18} />
                    </button>

                    {menuOpenId === b.id && (
                      <div className="absolute right-0 mt-2 bg-white border rounded-md shadow-md text-sm z-[9999] w-44">
                        <button
                          className="flex items-center gap-2 w-full px-3 py-2 hover:bg-gray-100"
                          onClick={() => {
                            setSelectedBoard(b);
                            setDetailsOpen(true);
                            setMenuOpenId(null);
                          }}
                        >
                          <Eye size={14} /> View Details
                        </button>

                        <button
                          className="flex items-center gap-2 w-full px-3 py-2 hover:bg-gray-100"
                          onClick={() => {
                            setSelectedBoard(b);
                            setBoardToEdit(b);
                            setEditOpen(true);
                            setMenuOpenId(null);
                          }}
                        >
                          <Edit size={14} /> Edit
                        </button>

                        <button
                          className="flex items-center gap-2 w-full px-3 py-2 text-red-600 hover:bg-red-50"
                          onClick={() => {
                            setMenuOpenId(null);
                            handleDelete(b.id);
                          }}
                        >
                          <Trash size={14} /> Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modals */}
      <AddBoardModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onCreated={fetchData}
      />

      {selectedBoard && (
        <>
          <BoardDetailsModal
            open={detailsOpen}
            onClose={() => setDetailsOpen(false)}
            board={selectedBoard}
            onEdit={(board) => {
              setDetailsOpen(false);
              setBoardToEdit(board);
              setEditOpen(true);
            }}
          />

          {boardToEdit && (
            <EditBoardModal
              open={editOpen}
              onClose={() => setEditOpen(false)}
              board={boardToEdit}
              onUpdated={fetchData}
            />
          )}
        </>
      )}
    </div>
  );
}
