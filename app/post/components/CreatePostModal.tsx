"use client";

import { useState } from "react";
import { PostForm } from "./PostForm";
import { createPost, Post } from "@/lib/posts";
import { emptyPostFormData } from "@/lib/emptyPostForm";
import { toast } from "react-hot-toast";

interface CreatePostModalProps {
  open: boolean;
  onClose: () => void;
  onCreated: (post: Post) => void;
}

export default function CreatePostModal({
  open,
  onClose,
  onCreated,
}: CreatePostModalProps) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (data: FormData): Promise<void> => {
    setLoading(true);
    try {
      const post = await createPost(data);
      toast.success("Post created");
      onCreated(post);
      onClose();
    } catch {
      toast.error("Failed to create post");
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <PostForm
      initialData={emptyPostFormData} // ✅ correct type
      onSubmit={handleSubmit}
      loading={loading}
    />
  );
}
