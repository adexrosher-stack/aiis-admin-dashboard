"use client";

import { useState } from "react";
import { PostStatus, PostType } from "@/lib/posts";
import { PostFormData } from "@/lib/post-form";

interface PostFormProps {
  initialData: PostFormData;
  onSubmit: (data: FormData) => Promise<void>;
  loading: boolean;
}

export function PostForm({
  initialData,
  onSubmit,
  loading,
}: PostFormProps) {
  const [title, setTitle] = useState(initialData.title);
  const [type, setType] = useState<PostType>(initialData.type);
  const [description, setDescription] = useState(initialData.description);
  const [content, setContent] = useState(initialData.content);
  const [status, setStatus] = useState<PostStatus>(initialData.status);
  const [date, setDate] = useState(initialData.date);
  const [image, setImage] = useState<File | null>(null);
  const [imageSource, setImageSource] = useState(initialData.imageSource ?? "");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = new FormData();
    data.append("title", title);
    data.append("type", type);
    data.append("excerpt", description);
    data.append("content", content);
    data.append("status", status);
    data.append("published_at", date);

    if (image) data.append("image", image);
    if (imageSource) data.append("image_source", imageSource);

    await onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        required
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
        className="w-full border px-3 py-2"
      />

      <select
        required
        value={type}
        onChange={(e) => setType(e.target.value as PostType)}
        className="w-full border px-3 py-2"
      >
        <option value="">Select type</option>
        <option value="news">News</option>
        <option value="event">Event</option>
        <option value="article">Article</option>
      </select>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value as PostStatus)}
        className="w-full border px-3 py-2"
      >
        <option value="draft">Draft</option>
        <option value="published">Published</option>
        <option value="archived">Archived</option>
      </select>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="w-full border px-3 py-2"
      />

      <textarea
        required
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Excerpt"
        className="w-full border px-3 py-2"
      />

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Content"
        className="w-full border px-3 py-2"
      />

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImage(e.target.files?.[0] ?? null)}
      />

      <input
        value={imageSource}
        onChange={(e) => setImageSource(e.target.value)}
        placeholder="Image source"
        className="w-full border px-3 py-2"
      />

      <button
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        {loading ? "Saving..." : "Save Post"}
      </button>
    </form>
  );
}
