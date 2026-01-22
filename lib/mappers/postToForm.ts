import { Post } from "@/lib/posts";
import { PostFormData } from "@/lib/post-form";

export function postToFormData(post: Post): PostFormData {
  return {
    title: post.title,
    type: post.type,           // ✅ correct
    description: post.excerpt,
    content: post.content ?? "",
    status: post.status,
    date: post.published_at
      ? post.published_at.slice(0, 10)
      : "",
    imageSource: "",
  };
}
