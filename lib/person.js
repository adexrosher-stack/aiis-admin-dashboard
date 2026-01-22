import api from "./api";

/* ---------- LIST ---------- */
export const getPeople = async (type) => {
  const res = await api.get("/admin/people", {
    params: { type },
  });

  return res.data;
};

/* ---------- CREATE ---------- */
export const createPerson = async (data) => {
  const formData = new FormData();

  Object.entries(data).forEach(([k, v]) => {
    if (v !== undefined && v !== null) {
      if (v instanceof File || v instanceof Blob) {
        formData.append(k, v);
      } else {
        formData.append(k, String(v));
      }
    }
  });

  const res = await api.post("/admin/people", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data;
};

/* ---------- UPDATE ---------- */
export const updatePerson = async (id, data) => {
  const formData = new FormData();

  Object.entries(data).forEach(([k, v]) => {
    if (v !== undefined && v !== null) {
      if (v instanceof File || v instanceof Blob) {
        formData.append(k, v);
      } else {
        formData.append(k, String(v));
      }
    }
  });

  const res = await api.post(`/admin/people/${id}?_method=PUT`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data;
};

/* ---------- DELETE ---------- */
export const deletePerson = async (id) => {
  const res = await api.delete(`/admin/people/${id}`);
  return res.data;
};
