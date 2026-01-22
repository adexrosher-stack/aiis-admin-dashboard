import api from "./api";

export interface CategoriesResponse {
  categories: string[];
}

export async function getCategories() {
  const res = await api.get<{ data: CategoriesResponse }>("/categories");
  return res.data;
}
