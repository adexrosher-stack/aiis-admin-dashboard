"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useEffect } from "react";
import { Post } from "@/lib/posts";

type Props = {
  open: boolean;
  onClose: () => void;
  post: Post | null;
};

export default function PostDetailsModal({
  open,
  onClose,
  post,
}: Props) {
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open || !post) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-4xl rounded-lg shadow-lg max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <h2 className="text-lg font-semibold">
            Post Details
          </h2>
          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-gray-100"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {/* Meta Info */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <p className="text-gray-500">Title</p>
              <p className="font-medium">{post.title}</p>
            </div>

            <div>
              <p className="text-gray-500">Type</p>
              <p className="capitalize">{post.type}</p>
            </div>

            <div>
              <p className="text-gray-500">Status</p>
              <span
                className={`inline-block px-2 py-1 rounded text-xs ${
                  post.status === "published"
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-200 text-gray-600"
                }`}
              >
                {post.status}
              </span>
            </div>

            <div>
              <p className="text-gray-500">Published At</p>
              <p>{post.published_at || "-"}</p>
            </div>
          </div>

        {/* Featured Image */}
{post.featured_image_url && (
  <div>
    <p className="text-sm text-gray-500 mb-2">
      Featured Image
    </p>
    <div className="relative w-full h-64 rounded-md overflow-hidden border">
      <Image
        src={post.featured_image_url}
        alt={post.title}
        fill
        className="object-cover"
        sizes="100vw"
        unoptimized
      />
    </div>
  </div>
)}


          {/* Gallery Images */}
          {post.images?.length > 0 && (
            <div>
              <p className="text-sm text-gray-500 mb-2">
                Gallery Images
              </p>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {post.images.map((img) => (
                  <div
                    key={img.id}
                    className="relative h-40 rounded-md overflow-hidden border"
                  >
                    <Image
                      src={img.url}
                      alt={img.caption || post.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      unoptimized
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Excerpt */}
          {post.excerpt && (
            <div>
              <p className="text-sm text-gray-500 mb-1">
                Excerpt
              </p>
              <p className="text-gray-700">
                {post.excerpt}
              </p>
            </div>
          )}

          {/* Content */}
          <div>
            <p className="text-sm text-gray-500 mb-1">
              Content
            </p>
            <div className="text-gray-700 whitespace-pre-line">
              {post.content}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t bg-gray-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm rounded bg-gray-800 text-white hover:bg-gray-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
