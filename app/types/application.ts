export type ApplicationStatus = "pending" | "accepted" | "rejected" | "incomplete";

export interface Education {
  degree: string;
  institution: string;
  year: string;
}

export interface Document {
  name: string;
  url: string;
}

export interface Application {
  id: string;
  name: string;
  email: string;
  phone?: string;
  program: string;
  date?: string;
  status: ApplicationStatus;
  education?: Education[];
  documents?: Document[];
  notes?: string[];
  created_at?: string;
  updated_at?: string;
}

export interface PaginatedApplications {
  data: Application[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
}
