"use client";

import { useState } from "react";
import { PostForm } from "./PostForm";
import { updatePost, Post } from "@/lib/posts";
import { postToFormData } from "@/lib/mappers/postToForm";
import { toast } from "react-hot-toast";

interface EditPostModalProps {
  open: boolean;
  onClose: () => void;
  post: Post;
  onUpdated: (post: Post) => void;
}

export default function EditPostModal({
  open,
  onClose,
  post,
  onUpdated,
}: EditPostModalProps) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (formData: FormData) => {
    try {
      setLoading(true);

      const updatedPost = await updatePost(post.id, formData);

      toast.success("Post updated");
      onUpdated(updatedPost);
      onClose();
    } catch {
      toast.error("Failed to update post");
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <PostForm
      initialData={postToFormData(post)}  // ✅ FIXED
      onSubmit={handleSubmit}
      loading={loading}
    />
  );
}
