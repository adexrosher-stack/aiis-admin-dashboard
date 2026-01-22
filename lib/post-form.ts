import { PostStatus, PostType } from "@/lib/posts";

export interface PostFormData {
  title: string;
  type: PostType;
  description: string;
  
  content: string;
  status: PostStatus;
  date: string;
  imageSource?: string;
}
