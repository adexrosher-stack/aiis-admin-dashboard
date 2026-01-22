"use client";

import Image from "next/image";
import { X, Pencil } from "lucide-react";
import { useEffect } from "react";
import { Post } from "@/lib/posts";

type Props = {
  open: boolean;
  onClose: () => void;
  post: Post | null;
  onEdit: (post: Post) => void;
};

export default function PostDetailsModal({
  open,
  onClose,
  post,
  onEdit,
}: Props) {
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open || !post) return null;

  const publishedAt = post.published_at
    ? new Date(post.published_at).toLocaleString()
    : "-";

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-5xl rounded-xl shadow-lg max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <h2 className="text-lg font-semibold">Post Details</h2>
          <button onClick={onClose} className="p-1 rounded hover:bg-gray-100">
            <X size={18} />
          </button>
        </div>

        {/* BODY */}
        <div className="p-6 space-y-8">
          {/* META */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
            <Info label="Title" value={post.title} />
            <Info label="Type" value={post.type} />
            <Info label="Status">
              <span
                className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                  post.status === "published"
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-200 text-gray-600"
                }`}
              >
                {post.status}
              </span>
            </Info>
            <Info label="Published At" value={publishedAt} />
          </div>

          {/* FEATURED IMAGE */}
          {post.featured_image_url && (
            <section>
              <p className="text-sm text-gray-500 mb-2">Featured Image</p>
              <div className="relative w-full aspect-video rounded-lg overflow-hidden border bg-gray-100">
                <Image
                  src={post.featured_image_url}
                  alt={post.title}
                  fill
                  className="object-cover"
                  sizes="100vw"
                  unoptimized
                />
              </div>
            </section>
          )}

          {/* GALLERY */}
          <section>
            <p className="text-sm text-gray-500 mb-3">Gallery Images</p>

            {post.images && post.images.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {post.images.map((img, index) => (
                  <div
                    key={img.id}
                    className="relative aspect-square rounded-lg overflow-hidden border bg-gray-100"
                  >
                    <Image
                      src={img.url}
                      alt={`Gallery ${index + 1}`}
                      fill
                      className="object-cover hover:scale-105 transition"
                      sizes="200px"
                      unoptimized
                    />
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-400">No gallery images</p>
            )}
          </section>

          {/* EXCERPT */}
          {post.excerpt && (
            <section>
              <p className="text-sm text-gray-500 mb-1">Excerpt</p>
              <p className="text-gray-700 leading-relaxed">{post.excerpt}</p>
            </section>
          )}

          {/* CONTENT */}
          <section>
            <p className="text-sm text-gray-500 mb-1">Content</p>
            <div className="text-gray-700 whitespace-pre-line leading-relaxed">
              {post.content}
            </div>
          </section>
        </div>

        {/* FOOTER */}
        <div className="px-6 py-4 border-t bg-gray-50 flex justify-between">
          <button
            onClick={() => onEdit(post)}
            className="flex items-center gap-2 px-4 py-2 text-sm rounded-md bg-blue-600 text-white hover:bg-blue-700"
          >
            <Pencil size={16} />
            Edit Post
          </button>

          <button
            onClick={onClose}
            className="px-4 py-2 text-sm rounded-md bg-gray-800 text-white hover:bg-gray-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- HELPER ---------- */
function Info({
  label,
  value,
  children,
}: {
  label: string;
  value?: string;
  children?: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-gray-500">{label}</p>
      {children || <p className="font-medium">{value || "-"}</p>}
    </div>
  );
}
