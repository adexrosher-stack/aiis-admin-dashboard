import api from "./api";

/* ================= Types ================= */

export interface Faculty {
  id: number;
  name: string;
  title: string | null;
  degrees: string | null;
  image: string | null;
  image_url: string | null;
  order: number | null;
  type: "faculty";
  created_at: string;
  updated_at: string;
}

/* ================= API ================= */

/** GET faculty */
export const getFaculties = async (): Promise<Faculty[]> => {
  const res = await api.get<Faculty[]>("/people/faculty");
  return res.data;
};

/** CREATE faculty */
export const createFaculty = async (
  data: FormData
): Promise<Faculty> => {
  const res = await api.post<Faculty>(
    "/admin/people",
    data,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return res.data;
};

/** UPDATE faculty */
export const updateFaculty = async (
  id: number,
  data: FormData
): Promise<Faculty> => {
  const res = await api.post<Faculty>(
    `/admin/people/${id}?_method=PUT`,
    data,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return res.data;
};

/** DELETE faculty */
export const deleteFaculty = async (
  id: number
): Promise<void> => {
  await api.delete(`/admin/people/${id}`);
};

/** CHECK ORDER EXISTS */
export const checkFacultyOrderExists = async (
  order: number
): Promise<boolean> => {
  const res = await api.get(
    `/admin/faculties/check-order/${order}`
  );
  return res.data.exists;
};

/** 🔁 SWAP ORDER */
export const swapFacultyOrder = async (
  sourceId: number,
  targetId: number
) => {
  return api.post("/admin/people/swap-order", {
    source_id: sourceId,
    target_id: targetId,
  });
};
