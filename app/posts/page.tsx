"use client";

import { useState, useEffect } from "react";
import { getAdminPosts, getAdminPost, archivePost,restorePost, Post } from "@/lib/posts";

import CreatePostModal from "./components/CreatePostModal";
import PostRow from "./components/PostRow";
import PostDetailsModal from "./components/PostDetailsModal";
import EditPostModal from "./components/EditPostModal";
import DeleteConfirmModal from "./components/DeleteConfirmModal";

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [createOpen, setCreateOpen] = useState(false);
  const [viewPost, setViewPost] = useState<Post | null>(null);
  const [editPost, setEditPost] = useState<Post | null>(null);
  const [deletePostId, setDeletePostId] = useState<number | null>(null);

  /* ---------------- FETCH POSTS (ADMIN) ---------------- */
  const fetchPosts = async () => {
    setLoading(true);
    try {
      const res = await getAdminPosts(page);
      setPosts(res.data);
      setTotalPages(res.last_page);
    } catch (err) {
      console.error("Failed to fetch posts", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [page]);

  /* ---------------- CREATE ---------------- */
  const handlePostCreated = () => {
    setCreateOpen(false);
    fetchPosts(); // 🔥 ALWAYS REFRESH FROM SERVER
  };

  /* ---------------- VIEW ---------------- */
  const handleView = async (post: Post) => {
    try {
      const fullPost = await getAdminPost(post.id);
      setViewPost(fullPost);
    } catch (err) {
      console.error("Failed to load post details", err);
    }
  };

  /* ---------------- ARCHIVE ---------------- */
const handleArchive = async (id: number) => {
  try {
    const updated = await archivePost(id);

    setPosts((prev) =>
      prev.map((p) => (p.id === updated.id ? updated : p))
    );
  } catch (err) {
    console.error("Archive failed", err);
  }
};

const handleRestore = async (id: number) => {
  try {
    const updated = await restorePost(id);

    setPosts((prev) =>
      prev.map((p) => (p.id === updated.id ? updated : p))
    );
  } catch (err) {
    console.error("Restore failed", err);
  }
};


  /* ---------------- DELETE ---------------- */
  const handleDeleteSuccess = () => {
    setDeletePostId(null);
    fetchPosts();
  };

  return (
    <div className="p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Posts</h1>

        <button
          onClick={() => setCreateOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          New Post
        </button>
      </div>

      {/* LOADING */}
      {loading && <p>Loading posts...</p>}

      {/* EMPTY */}
      {!loading && posts.length === 0 && <p>No posts found.</p>}

      {/* LIST */}
      <div className="space-y-3">
        {posts.map((post) => (
          <PostRow
            key={post.id}
            post={post}
            onView={() => handleView(post)}
            onEdit={() => setEditPost(post)}
            onDelete={() => setDeletePostId(post.id)}
            onArchive={() => handleArchive(post.id)}
            onUnarchive={() => handleRestore(post.id)}
          />
        ))}
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="flex justify-between mt-6">
          <button
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page === 1}
            className="px-4 py-2 bg-gray-200 rounded"
          >
            Previous
          </button>

          <span className="text-gray-500">
            Page {page} of {totalPages}
          </span>

          <button
            onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
            disabled={page === totalPages}
            className="px-4 py-2 bg-gray-200 rounded"
          >
            Next
          </button>
        </div>
      )}

      {/* MODALS */}
      <CreatePostModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreated={handlePostCreated}
      />

      {viewPost && (
        <PostDetailsModal
          open
          post={viewPost}
          onClose={() => setViewPost(null)}
          onEdit={(post) => {
            setEditPost(post);
            setViewPost(null);
          }}
        />
      )}

    {editPost && (
  <EditPostModal
    open
    post={editPost}
    onClose={() => setEditPost(null)}
    onUpdated={(updatedPost) => {
    
      setPosts((prev) =>
        prev.map((p) =>
          p.id === updatedPost.id ? updatedPost : p
        )
      );

      setViewPost(updatedPost);

      
      setEditPost(null);
    }}
  />
)}


      {deletePostId && (
        <DeleteConfirmModal
          open
          postId={deletePostId}
          onClose={() => setDeletePostId(null)}
          onDeleted={handleDeleteSuccess}
        />
      )}
    </div>
  );
}
