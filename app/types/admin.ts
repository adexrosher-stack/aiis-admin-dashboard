export interface AdminInfo {
  id: number;
  username: string;
  email: string;
  name: string | null;
  role: string;
  phone: string | null;
  created_at: string;
  updated_at: string;
}

export interface UpdateAdminPayload {
  username?: string;
  email?: string;
  name?: string | null;
  phone?: string | null;
}

export interface ChangePasswordPayload {
  current_password: string;
  new_password: string;
  new_password_confirmation: string;
}
