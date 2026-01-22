import { Post } from "./post";

export const emptyPost: Post = {
  id: 0,
  title: "",
  author: "",
  category: "",
  description: "",
  content: "",
  status: "draft",
  featured: false,
  image: null,
  image_source: "",
  date: new Date().toISOString().slice(0, 10),
  created_at: "",
  updated_at: "",
};
