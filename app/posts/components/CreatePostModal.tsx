"use client";

import { useState, useEffect } from "react";
import Modal from "@/components/ui/Modal";
import { createPost } from "@/lib/posts";
import Image from "next/image";
import toast from "react-hot-toast";

interface Props {
  open: boolean;
  onClose: () => void;
  onCreated: () => void; // ✅ no Post argument anymore
}

export default function CreatePostModal({ open, onClose, onCreated }: Props) {
  const [form, setForm] = useState({
    title: "",
    type: "news",
    excerpt: "",
    content: "",
    status: "published",
  });

  const [featured, setFeatured] = useState<File | null>(null);
  const [gallery, setGallery] = useState<File[]>([]);
  const [preview, setPreview] = useState<string | null>(null);
  const [galleryPreview, setGalleryPreview] = useState<string[]>([]);
  const [publishedAt, setPublishedAt] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /* ---------- RESET WHEN MODAL CLOSES ---------- */
  useEffect(() => {
    if (!open) {
      setForm({
        title: "",
        type: "news",
        excerpt: "",
        content: "",
        status: "published",
      });
      setFeatured(null);
      setGallery([]);
      setPreview(null);
      setGalleryPreview([]);
      setPublishedAt("");
      setError(null);
    }
  }, [open]);

  /* ---------- SUBMIT ---------- */
  const submit = async () => {
    setError(null);

    if (!form.title || !form.excerpt || !form.content) {
      setError("Title, Excerpt, and Content are required.");
      return;
    }

    if (form.status === "scheduled" && !publishedAt) {
      setError("Scheduled posts require a publish date.");
      return;
    }

    if (!featured) {
      setError("Featured image is required.");
      return;
    }

    setLoading(true);

    try {
      const fd = new FormData();

      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      fd.append("featured_image", featured);

      gallery.forEach((img) => fd.append("images[]", img));

      if (publishedAt) {
        fd.append("published_at", publishedAt);
      }

      await createPost(fd);

      toast.success("✅ Post created successfully");

      onClose();
      onCreated(); // ✅ parent refetches from API
    } catch (err) {
      toast.error("❌ Failed to create post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Create Post">
      <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
        {/* TITLE */}
        <input
          placeholder="Title"
          className="w-full border rounded px-3 py-2"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        {/* TYPE */}
        <select
          className="w-full border rounded px-3 py-2"
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        >
          <option value="news">News</option>
          <option value="event">Event</option>
          <option value="article">Article</option>
        </select>

        {/* STATUS */}
        <select
          className="w-full border rounded px-3 py-2"
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          
          <option value="published">Published</option>
          <option value="scheduled">Scheduled</option>
          
        </select>

        {/* PUBLISHED AT */}
        {form.status === "scheduled" && (
          <div>
            <label className="font-medium block mb-1">Publish Date</label>
          <input
  type="datetime-local"
  value={publishedAt}
  onChange={(e) => setPublishedAt(e.target.value)}
/>

          </div>
        )}

        {/* FEATURED IMAGE */}
        <div>
          <label className="font-medium block mb-1">Featured Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              setFeatured(file);
              setPreview(URL.createObjectURL(file));
            }}
          />

          {preview && (
            <div className="mt-2 relative h-40 rounded overflow-hidden border">
              <Image src={preview} alt="Preview" fill className="object-cover" />
            </div>
          )}
        </div>

        {/* GALLERY */}
        <div>
          <label className="font-medium block mb-1">Gallery Images</label>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => {
              const files = Array.from(e.target.files || []);
              setGallery(files);
              setGalleryPreview(files.map((f) => URL.createObjectURL(f)));
            }}
          />

          {galleryPreview.length > 0 && (
            <div className="grid grid-cols-4 gap-2 mt-2">
              {galleryPreview.map((src, i) => (
                <div key={i} className="relative h-20 rounded overflow-hidden border">
                  <Image src={src} alt="Gallery" fill className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* EXCERPT */}
        <textarea
          placeholder="Excerpt"
          rows={3}
          className="w-full border rounded px-3 py-2"
          value={form.excerpt}
          onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
        />

        {/* CONTENT */}
        <textarea
          placeholder="Content"
          rows={6}
          className="w-full border rounded px-3 py-2"
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
        />
      </div>

      {error && <p className="text-red-600 mt-2">{error}</p>}

      <div className="pt-4 border-t mt-4">
        <button
          onClick={submit}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded disabled:bg-gray-400"
        >
          {loading ? "Creating..." : "Create Post"}
        </button>
      </div>
    </Modal>
  );
}
