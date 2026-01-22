import api from "./api";

// -----------------------------
// TYPES
// -----------------------------

export interface Settings {
  id?: number;

  // general
  site_name?: string;
  contact_email?: string;
  contact_phone?: string;
  address?: string;

  // appearance
  primary_color?: string;
  secondary_color?: string;
  logo?: string | null;
  favicon?: string | null;
  logo_url?: string | null;
  favicon_url?: string | null;

  // notifications
  email_notifications?: boolean | null;
  sms_notifications?: boolean | null;
  push_notifications?: boolean | null;

  // security
  two_factor_enabled?: boolean | null;
  login_alerts?: boolean | null;
}

export interface GeneralSettings {
  site_name?: string;
  contact_email?: string | null;
  contact_phone?: string | null;
  address?: string | null;
}

export interface AppearanceSettings {
  primary_color?: string;
  secondary_color?: string;
  logo?: File | null;
  favicon?: File | null;
}

export interface AccountSettings {
  username?: string;
  email?: string;
}

export interface NotificationSettings {
  email_notifications?: boolean;
  sms_notifications?: boolean;
  push_notifications?: boolean;
}

export interface SecuritySettings {
  two_factor_enabled?: boolean;
  login_alerts?: boolean;
}

// Union
export type SettingsPayload =
  | GeneralSettings
  | AppearanceSettings
  | AccountSettings
  | NotificationSettings
  | SecuritySettings;

// -----------------------------
// API CALLS
// -----------------------------

/** Fetch all settings */
export const fetchSettings = async (): Promise<Settings> => {
  const res = await api.get("/settings");
  return res.data;
};

/** Update NON-FILE settings (general, notifications, security, account) */
export const updateSettings = async (
  payload: SettingsPayload
): Promise<Settings> => {
  const res = await api.post("/settings/bulk-update", payload);
  return res.data.data;
};

/** Update settings WITH FILE UPLOAD (appearance) */
export const updateSettingsWithFiles = async (
  payload: AppearanceSettings
): Promise<Settings> => {
  const formData = new FormData();

  Object.entries(payload).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      formData.append(key, value);
    }
  });

  const res = await api.post("/settings/update", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data.data;
};
