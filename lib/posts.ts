import api from "./api";

/* ---------------- TYPES ---------------- */

export type PostType = "event" | "news" | "article";
export type PostStatus = "draft" | "published" | "archived" | "scheduled";

export interface PostImage {
  id: number;
  url: string;
  caption: string | null;
}

export interface Post {
  id: number;
  title: string;
  slug: string;
  type: PostType;
  excerpt: string;
  content: string;
  featured_image_url?: string | null;
  published_at: string | null;
  status: PostStatus;
  images: PostImage[];
}

export interface PaginatedPosts {
  current_page: number;
  data: Post[];
  last_page: number;
  per_page: number;
  total: number;
}

/* ================= ADMIN ================= */

/* ---------- POSTS ---------- */

export const getAdminPosts = async (
  page = 1
): Promise<PaginatedPosts> => {
  const res = await api.get(`/admin/posts?page=${page}`);
  return res.data;
};

export const getAdminPost = async (id: number): Promise<Post> => {
  const res = await api.get(`/admin/posts/${id}`);
  return res.data.data;
};

export const createPost = async (
  data: FormData
): Promise<Post> => {
  const res = await api.post("/admin/posts", data, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data.data;
};

export const updatePost = async (
  id: number,
  data: FormData
): Promise<Post> => {
  const res = await api.post(
    `/admin/posts/${id}?_method=PUT`,
    data,
    { headers: { "Content-Type": "multipart/form-data" } }
  );

  return res.data.data;
};

export const deletePost = async (id: number): Promise<void> => {
  await api.delete(`/admin/posts/${id}`);
};

/* ---------- ARCHIVE / RESTORE ---------- */

export const archivePost = async (
  postId: number
): Promise<Post> => {
  const res = await api.patch(`/admin/posts/${postId}/archive`);
  return res.data.data;
};

export const restorePost = async (
  postId: number
): Promise<Post> => {
  const res = await api.patch(`/admin/posts/${postId}/restore`);
  return res.data.data;
};

/* ---------- GALLERY IMAGES ---------- */

/** ✅ Delete gallery image (FIXED ROUTE) */
export const deletePostImage = async (
  postId: number,
  imageId: number
): Promise<Post> => {
  const res = await api.delete(
    `/admin/posts/${postId}/images/${imageId}`
  );

  return res.data.data;
};

/** ✅ Replace gallery image (FIXED ROUTE) */
export const replacePostImage = async (
  postId: number,
  imageId: number,
  file: File
): Promise<Post> => {
  const form = new FormData();
  form.append("image", file);

  const res = await api.post(
    `/admin/posts/${postId}/images/${imageId}?_method=PUT`,
    form,
    { headers: { "Content-Type": "multipart/form-data" } }
  );

  return res.data.data;
};

/* ================= PUBLIC ================= */

export const getPublicPosts = async (
  page = 1
): Promise<PaginatedPosts> => {
  const res = await api.get(`/posts?page=${page}`);
  return res.data;
};

export const getPostBySlug = async (
  slug: string
): Promise<Post> => {
  const res = await api.get(`/posts/${slug}`);
  return res.data.data;
};
