import api from "./api";

/* ================= Types ================= */

export interface BoardMember {
  id: number;
  name: string;
  title: string | null;
  degrees: string | null;
  image_url: string | null;
  order: number | null;
  type: "board";
  created_at: string;
  updated_at: string;
}

/* ================= API ================= */

/** Get board members (public) */
export const getBoardMembers = async (): Promise<BoardMember[]> => {
  const res = await api.get<BoardMember[]>("/people/board");
  return res.data;
};

/** Create board member */
export const createBoardMember = async (
  data: FormData
): Promise<BoardMember> => {
  data.append("type", "board");

  const res = await api.post<{
    data: BoardMember;
  }>("/admin/people", data, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data.data;
};

/** Update board member */
export const updateBoardMember = async (
  id: number,
  data: FormData
): Promise<BoardMember> => {
  data.append("_method", "PUT");

  const res = await api.post<BoardMember>(
    `/admin/people/${id}`,
    data,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return res.data;
};


/** Delete board member */
export const deleteBoardMember = async (id: number): Promise<void> => {
  await api.delete(`/admin/people/${id}`);
};

export const checkBoardMemberOrderExists = async (order: number): Promise<boolean> => {
  const res = await api.get(`/admin/board-members/check-order/${order}`);
  return res.data.exists;
};

export const swapBoardOrder = async (
  sourceId: number,
  targetId: number
) => {
  return api.post("/admin/people/swap-order", {
    source_id: sourceId,
    target_id: targetId,
  });
};
