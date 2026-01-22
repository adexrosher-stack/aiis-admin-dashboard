"use client";

import { Post } from "@/lib/posts";

interface PostsTableProps {
  posts: Post[];
  loading?: boolean;
  onEdit: (post: Post) => void;
  onDelete: (post: Post) => void;
}

export default function PostsTable({
  posts,
  loading = false,
  onEdit,
  onDelete,
}: PostsTableProps) {
  if (loading) {
    return (
      <div className="py-6 text-center text-sm text-gray-500">
        Loading posts…
      </div>
    );
  }

  return (
    <table className="w-full text-sm border">
      <thead className="bg-gray-100">
        <tr>
          <th className="px-4 py-2 text-left">Title</th>
          <th className="px-4 py-2">Type</th>
          <th className="px-4 py-2">Status</th>
          <th className="px-4 py-2">Actions</th>
        </tr>
      </thead>

      <tbody>
        {posts.length === 0 ? (
          <tr>
            <td colSpan={4} className="text-center py-6">
              No posts found
            </td>
          </tr>
        ) : (
          posts.map((post) => (
            <tr key={post.id} className="border-t">
              <td className="px-4 py-2">{post.title}</td>
              <td className="px-4 py-2 capitalize">{post.type}</td>
              <td className="px-4 py-2 capitalize">{post.status}</td>
              <td className="px-4 py-2 space-x-3">
                <button
                  onClick={() => onEdit(post)}
                  className="text-green-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(post)}
                  className="text-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}
