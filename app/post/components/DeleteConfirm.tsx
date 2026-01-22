"use client";

interface DeleteConfirmProps {
  open: boolean;
  onClose: () => void;
  onDelete: () => void;
}

export default function DeleteConfirm({
  open,
  onClose,
  onDelete,
}: DeleteConfirmProps) {
  if (!open) return null;

  return (
    <div>
      <p>Delete this post?</p>
      <button onClick={onDelete}>Delete</button>
      <button onClick={onClose}>Cancel</button>
    </div>
  );
}
