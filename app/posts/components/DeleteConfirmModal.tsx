import Modal from "@/components/ui/Modal";
import { deletePost } from "@/lib/posts";

export default function DeleteConfirmModal({
  open,
  onClose,
  postId,
  onDeleted,
}: {
  open: boolean;
  onClose: () => void;
  postId: number;
  onDeleted: () => void;
}) {
  const confirm = async () => {
    await deletePost(postId);
    onDeleted();
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="Delete Post">
      <p className="text-gray-700 mb-4">
        Are you sure you want to delete this post? This action cannot be undone.
      </p>

      <div className="flex justify-end gap-2">
        <button onClick={onClose} className="px-4 py-2 border rounded">
          Cancel
        </button>
        <button
          onClick={confirm}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded"
        >
          Delete
        </button>
      </div>
    </Modal>
  );
}
