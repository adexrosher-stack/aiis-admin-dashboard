import api from "./api";

/* ================= TYPES ================= */

export type PostStatus = "published" | "draft" | "archived";

export interface Post {
  id: number;
  title: string;
  author?: string | null;
  category: string;
  description: string;
  content?: string | null;
  status: PostStatus;
  featured: boolean;
  image?: string | null;
  image_source?: string | null;
  date: string;
  created_at: string;
  updated_at: string;
}

export interface PostFilters {
  search?: string;
  category?: string;
  status?: PostStatus;
  page?: number;
  per_page?: number;
}

export interface PaginationMeta {
  total: number;
  per_page: number;
  current_page: number;
  last_page: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: Record<string, string[]>;
}

/* ================= API ================= */

export async function getPosts(
  filters?: PostFilters
): Promise<ApiResponse<{ posts: Post[]; pagination: PaginationMeta }>> {
  const res = await api.get("/posts", { params: filters });
  return res.data;
}

export async function createPost(
  data: FormData
): Promise<ApiResponse<Post>> {
  const res = await api.post("/posts", data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
}

export async function updatePost(
  id: number,
  data: FormData
): Promise<ApiResponse<Post>> {
  const res = await api.post(`/posts/${id}?_method=PUT`, data);
  return res.data;
}

export async function deletePost(
  id: number
): Promise<ApiResponse<null>> {
  const res = await api.delete(`/posts/${id}`);
  return res.data;
}
