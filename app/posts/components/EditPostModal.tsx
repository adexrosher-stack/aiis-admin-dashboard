"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X, Trash, RefreshCcw } from "lucide-react";
import api from "@/lib/api";
import { Post, PostImage, updatePost } from "@/lib/posts";

/* ---------- TYPES ---------- */
type PostType = "event" | "news" | "article";
type PostStatus = "draft" | "published" | "archived" | "scheduled";

/* ---------- PROPS ---------- */
type Props = {
  open: boolean;
  post: Post | null;
  onClose: () => void;
  onUpdated: (post: Post) => void;
};

export default function EditPostModal({
  open,
  post,
  onClose,
  onUpdated,
}: Props) {
  const [loading, setLoading] = useState(false);

  const [title, setTitle] = useState("");
  const [type, setType] = useState<PostType>("event");
  const [status, setStatus] = useState<PostStatus>("draft");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [publishedAt, setPublishedAt] = useState("");

  const [featuredImage, setFeaturedImage] = useState<File | null>(null);
  const [galleryImages, setGalleryImages] = useState<File[]>([]);
  const [existingImages, setExistingImages] = useState<PostImage[]>([]);

  /* ---------- PREFILL ---------- */
  useEffect(() => {
    if (!post) return;

    setTitle(post.title);
    setType(post.type);
    setStatus(post.status);
    setExcerpt(post.excerpt);
    setContent(post.content);
    setPublishedAt(post.published_at || "");
    setExistingImages(post.images || []);
  }, [post]);

  if (!open || !post) return null;

  /* ---------- DELETE IMAGE ---------- */
  const handleDeleteImage = async (imageId: number) => {
    if (!confirm("Delete this image?")) return;

    try {
      await api.delete(`/admin/post-images/${imageId}`);
      setExistingImages((prev) =>
        prev.filter((img) => img.id !== imageId)
      );
    } catch (err) {
      console.error(err);
      alert("Failed to delete image");
    }
  };

  /* ---------- REPLACE IMAGE ---------- */
  const handleReplaceImage = async (
    imageId: number,
    file?: File
  ) => {
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await api.post(
        `/admin/post-images/${imageId}?_method=PUT`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      const updated: PostImage = res.data.data;

      setExistingImages((prev) =>
        prev.map((img) =>
          img.id === imageId ? updated : img
        )
      );
    } catch (err) {
      console.error(err);
      alert("Failed to replace image");
    }
  };

  /* ---------- SUBMIT ---------- */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const form = new FormData();

      form.append("title", title);
      form.append("type", type);
      form.append("status", status);
      form.append("excerpt", excerpt);
      form.append("content", content);

      if (publishedAt) {
        form.append("published_at", publishedAt);
      }

      if (featuredImage) {
        form.append("featured_image", featuredImage);
      }

      galleryImages.forEach((img) => {
        form.append("images[]", img);
      });

      const updated = await updatePost(post.id, form);
      onUpdated(updated);
      onClose();
    } catch (err) {
      console.error(err);
      alert("Failed to update post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-4xl rounded-xl shadow-lg max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <h2 className="text-lg font-semibold">Edit Post</h2>
          <button onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <Field label="Title">
            <input
              className="input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Type">
              <select
                className="input"
                value={type}
                onChange={(e) => setType(e.target.value as PostType)}
              >
                <option value="event">Event</option>
                <option value="news">News</option>
                <option value="article">Article</option>
              </select>
            </Field>

            <Field label="Status">
              <select
                className="input"
                value={status}
                onChange={(e) => setStatus(e.target.value as PostStatus)}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
                <option value="scheduled">Scheduled</option>
              </select>
            </Field>
          </div>

          {status === "scheduled" && (
            <Field label="Publish Date">
              <input
                type="date"
                className="input"
                value={publishedAt}
                onChange={(e) => setPublishedAt(e.target.value)}
              />
            </Field>
          )}

          {/* FEATURED IMAGE */}
          <Field label="Featured Image">
            {post.featured_image_url && (
              <div className="relative w-full aspect-video mb-3 rounded overflow-hidden border">
                <Image
                  src={post.featured_image_url}
                  alt="Featured"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setFeaturedImage(e.target.files?.[0] || null)
              }
            />
          </Field>

          {/* GALLERY */}
          <Field label="Gallery Images">
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={(e) =>
                setGalleryImages(Array.from(e.target.files || []))
              }
            />

            {existingImages.length > 0 && (
              <div className="grid grid-cols-4 gap-3 mt-4">
                {existingImages.map((img) => (
                  <div
                    key={img.id}
                    className="relative group aspect-square rounded overflow-hidden border"
                  >
                    <Image
                      src={img.url}
                      alt="Gallery"
                      fill
                      className="object-cover"
                      unoptimized
                    />

                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-2">
                      <label className="bg-white p-2 rounded-full cursor-pointer">
                        <input
                          type="file"
                          hidden
                          accept="image/*"
                          onChange={(e) =>
                            handleReplaceImage(
                              img.id,
                              e.target.files?.[0]
                            )
                          }
                        />
                        <RefreshCcw size={16} />
                      </label>

                      <button
                        type="button"
                        onClick={() => handleDeleteImage(img.id)}
                        className="bg-red-600 text-white p-2 rounded-full"
                      >
                        <Trash size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Field>

          <Field label="Excerpt">
            <textarea
              className="input"
              rows={3}
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
            />
          </Field>

          <Field label="Content">
            <textarea
              className="input"
              rows={6}
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </Field>

          <div className="flex justify-end gap-3 pt-4 border-t">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-200 rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ---------- FIELD ---------- */
function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm text-gray-600 mb-1">
        {label}
      </label>
      {children}
    </div>
  );
}
