"use client";

import { useEffect, useState } from "react";
import {
  getAdminPosts,
  deletePost,
  Post,
} from "@/lib/posts";
import PostsTable from "./components/PostsTable";
import CreatePostModal from "./components/CreatePostModal";
import EditPostModal from "./components/EditPostModal";
import DeleteConfirm from "./components/DeleteConfirm";
import { toast } from "react-hot-toast";

export default function Page() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [selected, setSelected] = useState<Post | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    setLoading(true);
    try {
      const res = await getAdminPosts();
      setPosts(res.data); // ✅ Laravel pagination
    } catch {
      toast.error("Failed to load posts");
    } finally {
      setLoading(false);
    }
  };

  const handlePostCreated = (post: Post) => {
    setPosts((prev) => [post, ...prev]);
  };

  const handlePostUpdated = (updatedPost: Post) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === updatedPost.id ? updatedPost : post
      )
    );
    setSelected(updatedPost);
    setEditOpen(false);
  };

  const removePost = async () => {
    if (!selected) return;

    setLoading(true);
    try {
      await deletePost(selected.id);
      toast.success("Post deleted");

      setPosts((prev) =>
        prev.filter((post) => post.id !== selected.id)
      );
      setDeleteOpen(false);
      setSelected(null);
    } catch {
      toast.error("Failed to delete post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => {
          setEditOpen(false);
          setDeleteOpen(false);
          setCreateOpen(true);
        }}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Create Post
      </button>

      <PostsTable
        posts={posts}
        loading={loading}
        onEdit={(post) => {
          setDeleteOpen(false);
          setSelected(post);
          setEditOpen(true);
        }}
        onDelete={(post) => {
          setEditOpen(false);
          setSelected(post);
          setDeleteOpen(true);
        }}
      />

      <CreatePostModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreated={handlePostCreated}
      />

      {selected && (
        <EditPostModal
          open={editOpen}
          onClose={() => setEditOpen(false)}
          post={selected}
          onUpdated={handlePostUpdated}
        />
      )}

      {selected && (
        <DeleteConfirm
          open={deleteOpen}
          onClose={() => setDeleteOpen(false)}
          onDelete={removePost}
        />
      )}
    </>
  );
}
