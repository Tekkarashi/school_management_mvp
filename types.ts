
export enum UserRole {
  ADMIN = 'ADMIN',
  TEACHER = 'TEACHER'
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // Hashed in real backend
  role: UserRole;
  staffId: string;
  school: string;
  location: string;
}

export interface Student {
  id: string;
  admissionNumber: string;
  firstName: string;
  lastName: string;
  class: string;
  gender: 'Male' | 'Female';
  age: number;
  address: string;
  isAlumni: boolean;
  attendanceRate: number;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string;
  status: 'PRESENT' | 'ABSENT';
}

export interface ExamScore {
  id: string;
  studentId: string;
  subject: string;
  term: string;
  testScore: number;
  examScore: number;
  total: number;
  grade: string;
  approved: boolean;
}

export interface Insight {
  studentId: string;
  termAverage: number;
  rank: string;
  strengths: string[];
  weaknesses: string[];
  teacherRemark: string;
  principalRemark: string;
}
