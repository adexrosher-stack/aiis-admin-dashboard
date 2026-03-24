import api from "./api";

/* ---------- Raw API type (Laravel shape) ---------- */

export interface ApiNotification {
  id: string; // UUID from Laravel
  data: {
    title: string;
    message: string;
    application_id: number;
  };
  read_at: string | null;
  created_at: string;
}

/* ---------- UI-friendly type ---------- */

export interface Notification {
  id: string;
  title: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

/* ---------- Application UI type ---------- */

export interface Application {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string | null;
  gender?: string | null;
  campus?: string | null;
  program?: string | null;
  status: "pending" | "approved" | "rejected" | "waitlist" | string;
  submitted_at?: string | null;
  educations?: {
    institution: string;
    degree: string;
    field_of_study?: string | null;
    gpa?: string | null;
  }[];
  documents?: {
    name: string;
    url?: string | null;
  }[];
  references?: {
    name: string;
    email?: string | null;
    relationship?: string | null;
  }[];
}

/* ---------- Mapper ---------- */

const mapNotification = (n: ApiNotification): Notification => ({
  id: n.id,
  title: n.data.title,
  message: n.data.message,
  is_read: n.read_at !== null,
  created_at: n.created_at,
});

/* ---------- API Calls ---------- */

/**
 * Get all notifications
 */
export const getNotifications = async (): Promise<Notification[]> => {
  const res = await api.get("/notifications");

  return res.data.data.map((n: ApiNotification) =>
    mapNotification(n)
  );
};

/**
 * Mark notification as read
 */
export const markNotificationAsRead = async (
  id: string
): Promise<void> => {
  await api.post(`/notifications/${id}/read`);
};

/**
 * Get unread notifications + count
 */
export const getUnreadNotifications = async (): Promise<{
  data: Notification[];
  count: number;
}> => {
  const res = await api.get("/notifications/unread");

  return {
    data: res.data.data.map((n: ApiNotification) =>
      mapNotification(n)
    ),
    count: res.data.count,
  };
};
