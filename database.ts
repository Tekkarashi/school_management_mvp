
import { Student, User, UserRole, AttendanceRecord, ExamScore } from './types';

const STORAGE_KEYS = {
  USERS: 'ck_users',
  STUDENTS: 'ck_students',
  ATTENDANCE: 'ck_attendance',
  SCORES: 'ck_scores',
  CURRENT_USER: 'ck_current_user'
};

const SEED_USERS: User[] = [
  { id: 'u1', name: 'Adebayo Mensah', email: 'admin@school.ng', password: 'password', role: UserRole.ADMIN, staffId: 'ZA-ADMIN-01', school: 'Zeus Academy', location: 'Lagos, Nigeria' },
  { id: 'u2', name: 'Mrs. Adebayo', email: 'teacher@school.ng', password: 'password', role: UserRole.TEACHER, staffId: 'ZA-TEACH-01', school: 'Zeus Academy', location: 'Lagos, Nigeria' }
];

const SEED_STUDENTS: Student[] = [
  { id: '1', admissionNumber: 'NG/STU/2023/042', firstName: 'Chinedu', lastName: 'Okafor', class: 'JSS 1 Alpha', gender: 'Male', age: 12, address: '123 Herbert Macaulay Way, Yaba, Lagos', isAlumni: false, attendanceRate: 88 },
  { id: '2', admissionNumber: 'NG/STU/2023/085', firstName: 'Amina', lastName: 'Yusuf', class: 'JSS 1 Alpha', gender: 'Female', age: 11, address: '45 Aminu Kano Cres, Wuse, Abuja', isAlumni: false, attendanceRate: 69 },
  { id: '3', admissionNumber: 'NG/STU/2023/112', firstName: 'Emeka', lastName: 'Okafor', class: 'JSS 1 Alpha', gender: 'Male', age: 14, address: 'Plot 7, Garki 2, Abuja', isAlumni: false, attendanceRate: 85 },
  { id: '4', admissionNumber: 'NG/STU/2023/201', firstName: 'Funke', lastName: 'Bello', class: 'JSS 1 Alpha', gender: 'Female', age: 15, address: '12 Awolowo Rd, Ikoyi, Lagos', isAlumni: false, attendanceRate: 91 },
  { id: '5', admissionNumber: 'NG/STU/2023/345', firstName: 'Ibrahim', lastName: 'Musa', class: 'JSS 1 Alpha', gender: 'Male', age: 17, address: '55 Zoo Road, Kano', isAlumni: false, attendanceRate: 92 },
  { id: '6', admissionNumber: 'NG/STU/2023/401', firstName: 'Tunde', lastName: 'Bakare', class: 'JSS 1 Alpha', gender: 'Male', age: 12, address: '88 Bode Thomas, Surulere', isAlumni: false, attendanceRate: 95 },
  { id: '7', admissionNumber: 'NG/STU/2023/402', firstName: 'Zainab', lastName: 'Ahmed', class: 'JSS 1 Alpha', gender: 'Female', age: 13, address: '12 Kofo Abayomi, Victoria Island', isAlumni: false, attendanceRate: 82 },
  { id: '8', admissionNumber: 'NG/STU/2023/403', firstName: 'Kachi', lastName: 'Ibe', class: 'JSS 1 Alpha', gender: 'Male', age: 12, address: 'Plot 10, Lekki Phase 1', isAlumni: false, attendanceRate: 78 },
  { id: '9', admissionNumber: 'NG/STU/2023/404', firstName: 'Blessing', lastName: 'Uche', class: 'JSS 1 Alpha', gender: 'Female', age: 14, address: '45 Allen Avenue, Ikeja', isAlumni: false, attendanceRate: 89 },
  { id: '10', admissionNumber: 'NG/STU/2023/405', firstName: 'Bolaji', lastName: 'Olu', class: 'JSS 1 Alpha', gender: 'Male', age: 13, address: '22 Maryland Estate, Lagos', isAlumni: false, attendanceRate: 93 },
  { id: '11', admissionNumber: 'NG/STU/2023/406', firstName: 'Chinwe', lastName: 'Eze', class: 'JSS 1 Alpha', gender: 'Female', age: 12, address: 'Avenue 4, Festac Town', isAlumni: false, attendanceRate: 87 },
  { id: '12', admissionNumber: 'NG/STU/2023/407', firstName: 'Yinka', lastName: 'Adewale', class: 'JSS 1 Alpha', gender: 'Male', age: 15, address: '77 Obafemi Awolowo Way', isAlumni: false, attendanceRate: 90 },
  { id: '13', admissionNumber: 'NG/STU/2023/408', firstName: 'Mary', lastName: 'Okonkwo', class: 'JSS 1 Alpha', gender: 'Female', age: 14, address: '15 Admiralty Way, Lekki', isAlumni: false, attendanceRate: 94 },
  { id: '14', admissionNumber: 'NG/STU/2023/409', firstName: 'Sule', lastName: 'Adam', class: 'JSS 1 Alpha', gender: 'Male', age: 12, address: '10 Isa Kaita Rd, Kaduna', isAlumni: false, attendanceRate: 81 },
  { id: '15', admissionNumber: 'NG/STU/2023/410', firstName: 'Fola', lastName: 'Adeyemi', class: 'JSS 1 Alpha', gender: 'Female', age: 13, address: '5 Broad Street, Lagos', isAlumni: false, attendanceRate: 86 }
];

// Seed some initial scores for student 1 (Chinedu) so the insights view isn't empty
const SEED_SCORES: ExamScore[] = [
  { id: 's1', studentId: '1', subject: 'Mathematics', term: '1st Term', testScore: 35, examScore: 55, total: 90, grade: 'A', approved: true },
  { id: 's2', studentId: '1', subject: 'English Lang', term: '1st Term', testScore: 32, examScore: 48, total: 80, grade: 'A', approved: true },
  { id: 's3', studentId: '1', subject: 'Physics', term: '1st Term', testScore: 38, examScore: 58, total: 96, grade: 'A', approved: true }
];

export const DB = {
  init: () => {
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(SEED_USERS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.STUDENTS)) {
      localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(SEED_STUDENTS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.ATTENDANCE)) {
      localStorage.setItem(STORAGE_KEYS.ATTENDANCE, JSON.stringify([]));
    }
    if (!localStorage.getItem(STORAGE_KEYS.SCORES)) {
      localStorage.setItem(STORAGE_KEYS.SCORES, JSON.stringify(SEED_SCORES));
    }
  },

  login: async (email: string, password: string): Promise<User | null> => {
    const users: User[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      const { password: _, ...userWithoutPassword } = user;
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(userWithoutPassword));
      return userWithoutPassword as User;
    }
    return null;
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  },

  getCurrentUser: (): User | null => {
    const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return data ? JSON.parse(data) : null;
  },

  getStudents: (): Student[] => {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.STUDENTS) || '[]');
  },

  getStudent: (id: string): Student | undefined => {
    return DB.getStudents().find(s => s.id === id || s.admissionNumber === id);
  },

  saveStudent: (student: Student) => {
    const students = DB.getStudents();
    const index = students.findIndex(s => s.id === student.id);
    if (index > -1) students[index] = student;
    else students.push(student);
    localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
  },

  getAttendance: (date?: string): AttendanceRecord[] => {
    const all = JSON.parse(localStorage.getItem(STORAGE_KEYS.ATTENDANCE) || '[]');
    if (date) return all.filter((r: AttendanceRecord) => r.date === date);
    return all;
  },

  saveAttendance: (records: AttendanceRecord[]) => {
    const all = DB.getAttendance();
    const newIds = new Set(records.map(r => `${r.studentId}_${r.date}`));
    const filtered = all.filter(r => !newIds.has(`${r.studentId}_${r.date}`));
    localStorage.setItem(STORAGE_KEYS.ATTENDANCE, JSON.stringify([...filtered, ...records]));
  },

  getScores: (studentId?: string): ExamScore[] => {
    const all = JSON.parse(localStorage.getItem(STORAGE_KEYS.SCORES) || '[]');
    if (studentId) return all.filter((s: ExamScore) => s.studentId === studentId);
    return all;
  },

  saveScores: (newScores: ExamScore[]) => {
    const all = DB.getScores();
    const newIds = new Set(newScores.map(s => s.id));
    const filtered = all.filter(s => !newIds.has(s.id));
    localStorage.setItem(STORAGE_KEYS.SCORES, JSON.stringify([...filtered, ...newScores]));
  }
};

DB.init();
