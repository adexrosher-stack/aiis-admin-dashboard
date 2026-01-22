export interface Department {
  id: number;
  name: string;
  code: string;
}

export interface Course {
  id: number;
  name: string;
  code: string;
  pivot?: {
    enrolled_at: string;
    grade?: string;
  };
}

export interface Financial {
  id: number;
  balance: number;
  last_payment_date?: string;
  status: string;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  program: string;
  year: string;
  status: string;
  gpa?: number;
  image?: string;
  department?: Department;
  courses?: Course[];
  financial?: Financial;
  created_at?: string;
}
