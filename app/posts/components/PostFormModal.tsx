"use client";

import { useState } from "react";
import { Post, createPost, updatePost } from "@/lib/posts";
import {Button} from "@/components/ui/button";
import Modal from "@/components/ui/Modal";

interface Props {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  post?: Post; // 👈 if present → edit mode
}

export default function PostFormModal({
  open,
  onClose,
  onSuccess,
  post,
}: Props) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);

    if (post) {
      await updatePost(post.id, formData);
    } else {
      await createPost(formData);
    }

    setLoading(false);
    onSuccess();
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose}>
      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        <h2 className="text-xl font-semibold">
          {post ? "Edit Post" : "Create Post"}
        </h2>

        <input
          name="title"
          defaultValue={post?.title}
          className="w-full border rounded p-2"
          placeholder="Title"
          required
        />

        <select
          name="type"
          defaultValue={post?.type ?? "news"}
          className="w-full border rounded p-2"
        >
          <option value="event">Event</option>
          <option value="news">News</option>
          <option value="article">Article</option>
        </select>

        <textarea
          name="excerpt"
          defaultValue={post?.excerpt}
          className="w-full border rounded p-2"
          rows={2}
          placeholder="Excerpt"
        />

        <textarea
          name="content"
          defaultValue={post?.content}
          className="w-full border rounded p-2"
          rows={6}
          placeholder="Content"
        />

        <input type="file" name="featured_image" />

        <div className="flex justify-end gap-2">
          <Button variant="secondary" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button disabled={loading}>
            {loading ? "Saving..." : "Save"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
