// lib/types/admission.ts

export type AdmissionStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "waitlist"
  | "incomplete";

export interface AdmissionListItem {
  id: number;
  application_number: string;
  first_name: string;
  last_name: string;
  email: string;
  program_of_interest: string;
  status: AdmissionStatus;
  created_at: string;
}

export interface AdmissionStats {
  pending: number;
  approved: number;
  rejected: number;
  incomplete: number;
}

export interface AdmissionDetails extends AdmissionListItem {
  phone: string;

  educations?: {
    institution_name: string;
    degree: string;
    field_of_study?: string;
    graduation_year?: string;
    gpa?: string;
  }[];

  documents?: {
    name: string;
    uploaded: boolean;
  }[];
}
