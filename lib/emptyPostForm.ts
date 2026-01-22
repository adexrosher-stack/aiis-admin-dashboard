import { PostFormData } from "@/lib/post-form";

export const emptyPostFormData: PostFormData = {
  title: "",
  type: "news",        // default
  description: "",
  content: "",
  status: "draft",
  date: "",
  imageSource: "",
};
