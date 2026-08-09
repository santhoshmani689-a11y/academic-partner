import AsyncStorage from '@react-native-async-storage/async-storage';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../../../firebaseLogin';

export interface StudentProfile {
  name: string;
  studentId: string;
  email: string;
  department: string;
  year: string;
  semester: string;
  gpa: number;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  department: string;
  semester: string;
  credits: number;
  instructor: string;
  progress: number; // 0 to 100
  status: 'Active' | 'Completed' | 'Upcoming';
}

export interface Course {
  id: string;
  title: string;
  code: string;
  instructor: string;
  credits: number;
  semester: string;
  status: 'Enrolled' | 'Completed' | 'Available';
  schedule: string;
}

export interface AcademicRecord {
  id: string;
  subjectName: string;
  subjectCode: string;
  internalMarks: number; // out of 50 or 100
  assignmentStatus: 'Submitted' | 'Pending' | 'Graded';
  attendancePercent: number;
  grade: string; // A+, A, B, C, etc.
  credits: number;
  semester: string;
}

export interface TimetableSlot {
  id: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';
  time: string;
  subjectName: string;
  subjectCode: string;
  room: string;
}

export interface NoteItem {
  id: string;
  title: string;
  text: string;
  category: 'Lecture' | 'Assignment' | 'Exam' | 'General';
  date: string;
}

export interface AcademicDataState {
  profile: StudentProfile;
  subjects: Subject[];
  courses: Course[];
  records: AcademicRecord[];
  timetable: TimetableSlot[];
  notes: NoteItem[];
}

const DEFAULT_INITIAL_DATA: AcademicDataState = {
  profile: {
    name: 'Alex Johnson',
    studentId: 'CS2026-8942',
    email: 'alex.johnson@university.edu',
    department: 'Computer Science & Engineering',
    year: '3rd Year',
    semester: 'Semester 5',
    gpa: 3.84,
  },
  subjects: [
    {
      id: 'sub-1',
      name: 'Data Structures & Algorithms',
      code: 'CS204',
      department: 'CSE',
      semester: 'Semester 5',
      credits: 4,
      instructor: 'Dr. Sarah Jenkins',
      progress: 78,
      status: 'Active',
    },
    {
      id: 'sub-2',
      name: 'Database Management Systems',
      code: 'CS301',
      department: 'CSE',
      semester: 'Semester 5',
      credits: 4,
      instructor: 'Prof. Robert Chen',
      progress: 85,
      status: 'Active',
    },
    {
      id: 'sub-3',
      name: 'Operating Systems',
      code: 'CS302',
      department: 'CSE',
      semester: 'Semester 5',
      credits: 3,
      instructor: 'Dr. Alan Turing',
      progress: 64,
      status: 'Active',
    },
    {
      id: 'sub-4',
      name: 'Software Engineering',
      code: 'CS305',
      department: 'CSE',
      semester: 'Semester 5',
      credits: 3,
      instructor: 'Prof. Grace Hopper',
      progress: 92,
      status: 'Active',
    },
    {
      id: 'sub-5',
      name: 'Computer Networks',
      code: 'CS308',
      department: 'CSE',
      semester: 'Semester 5',
      credits: 4,
      instructor: 'Dr. Vint Cerf',
      progress: 45,
      status: 'Active',
    },
    {
      id: 'sub-6',
      name: 'Web Technologies Lab',
      code: 'CS310L',
      department: 'CSE',
      semester: 'Semester 5',
      credits: 2,
      instructor: 'Prof. Tim Berners-Lee',
      progress: 90,
      status: 'Active',
    },
    {
      id: 'sub-7',
      name: 'Linear Algebra & Calculus',
      code: 'MA101',
      department: 'Mathematics',
      semester: 'Semester 4',
      credits: 4,
      instructor: 'Dr. Katherine Johnson',
      progress: 100,
      status: 'Completed',
    },
    {
      id: 'sub-8',
      name: 'Digital Logic Architecture',
      code: 'CS102',
      department: 'CSE',
      semester: 'Semester 4',
      credits: 3,
      instructor: 'Dr. Claude Shannon',
      progress: 100,
      status: 'Completed',
    },
  ],
  courses: [
    {
      id: 'c-1',
      title: 'Full Stack Web Development with React & Node',
      code: 'CS204',
      instructor: 'Dr. Sarah Jenkins',
      credits: 4,
      semester: 'Semester 5',
      status: 'Enrolled',
      schedule: 'Mon, Wed 10:00 AM - 11:30 AM',
    },
    {
      id: 'c-2',
      title: 'Relational & NoSQL Database Architecture',
      code: 'CS301',
      instructor: 'Prof. Robert Chen',
      credits: 4,
      semester: 'Semester 5',
      status: 'Enrolled',
      schedule: 'Tue, Thu 02:00 PM - 03:30 PM',
    },
    {
      id: 'c-3',
      title: 'OS Internals & Process Synchronization',
      code: 'CS302',
      instructor: 'Dr. Alan Turing',
      credits: 3,
      semester: 'Semester 5',
      status: 'Enrolled',
      schedule: 'Fri 09:00 AM - 12:00 PM',
    },
    {
      id: 'c-4',
      title: 'Cloud Computing & Distributed Systems',
      code: 'CS405',
      instructor: 'Dr. Werner Vogels',
      credits: 3,
      semester: 'Semester 6',
      status: 'Available',
      schedule: 'Upcoming Semester',
    },
    {
      id: 'c-5',
      title: 'Artificial Intelligence & Neural Networks',
      code: 'CS412',
      instructor: 'Dr. Geoffrey Hinton',
      credits: 4,
      semester: 'Semester 6',
      status: 'Available',
      schedule: 'Upcoming Semester',
    },
  ],
  records: [
    {
      id: 'rec-1',
      subjectName: 'Data Structures & Algorithms',
      subjectCode: 'CS204',
      internalMarks: 44,
      assignmentStatus: 'Graded',
      attendancePercent: 92,
      grade: 'A',
      credits: 4,
      semester: 'Semester 5',
    },
    {
      id: 'rec-2',
      subjectName: 'Database Management Systems',
      subjectCode: 'CS301',
      internalMarks: 48,
      assignmentStatus: 'Graded',
      attendancePercent: 96,
      grade: 'A+',
      credits: 4,
      semester: 'Semester 5',
    },
    {
      id: 'rec-3',
      subjectName: 'Operating Systems',
      subjectCode: 'CS302',
      internalMarks: 38,
      assignmentStatus: 'Submitted',
      attendancePercent: 88,
      grade: 'B+',
      credits: 3,
      semester: 'Semester 5',
    },
    {
      id: 'rec-4',
      subjectName: 'Software Engineering',
      subjectCode: 'CS305',
      internalMarks: 46,
      assignmentStatus: 'Graded',
      attendancePercent: 94,
      grade: 'A+',
      credits: 3,
      semester: 'Semester 5',
    },
    {
      id: 'rec-5',
      subjectName: 'Linear Algebra & Calculus',
      subjectCode: 'MA101',
      internalMarks: 47,
      assignmentStatus: 'Graded',
      attendancePercent: 98,
      grade: 'A+',
      credits: 4,
      semester: 'Semester 4',
    },
  ],
  timetable: [
    { id: 'tt-1', day: 'Monday', time: '09:00 AM - 10:30 AM', subjectName: 'Data Structures & Algorithms', subjectCode: 'CS204', room: 'Hall 302' },
    { id: 'tt-2', day: 'Monday', time: '11:00 AM - 12:30 PM', subjectName: 'Database Management Systems', subjectCode: 'CS301', room: 'Lab 4B' },
    { id: 'tt-3', day: 'Tuesday', time: '10:00 AM - 11:30 AM', subjectName: 'Operating Systems', subjectCode: 'CS302', room: 'Hall 105' },
    { id: 'tt-4', day: 'Wednesday', time: '09:00 AM - 10:30 AM', subjectName: 'Software Engineering', subjectCode: 'CS305', room: 'Hall 201' },
    { id: 'tt-5', day: 'Thursday', time: '02:00 PM - 04:00 PM', subjectName: 'Web Technologies Lab', subjectCode: 'CS310L', room: 'Comp Lab 1' },
    { id: 'tt-6', day: 'Friday', time: '10:00 AM - 11:30 AM', subjectName: 'Computer Networks', subjectCode: 'CS308', room: 'Hall 402' },
  ],
  notes: [
    { id: 'n-1', title: 'Binary Search Tree Balancing', text: 'AVL trees require rotation when balance factor exceeds -1 or 1. Review RL and LR double rotations before midterms.', category: 'Lecture', date: '2026-08-05' },
    { id: 'n-2', title: 'DBMS Normalization Checklist', text: '3NF requires BCNF conditions for non-trivial functional dependencies. Ensure candidate keys are identified first.', category: 'Assignment', date: '2026-08-07' },
    { id: 'n-3', title: 'OS Midterm Review Topics', text: 'Deadlock avoidance using Banker algorithm, Page replacement LRU vs FIFO, semaphores vs mutex locks.', category: 'Exam', date: '2026-08-08' },
  ],
};

const STORAGE_KEY_ACADEMIC = 'ACADEMIC_PARTNER_DATA_V2';

export class AcademicService {
  private static getKey(): string {
    const uid = auth.currentUser?.uid;
    return uid ? `${STORAGE_KEY_ACADEMIC}_${uid}` : `${STORAGE_KEY_ACADEMIC}_GUEST`;
  }

  static async getAcademicData(): Promise<AcademicDataState> {
    const uid = auth.currentUser?.uid;
    const userEmail = auth.currentUser?.email;

    // 1. Try fetching from Firestore if user logged in
    if (uid && db) {
      try {
        const userDocRef = doc(db, 'users', uid);
        const docSnap = await getDoc(userDocRef);
        if (docSnap.exists()) {
          const remoteData = docSnap.data() as AcademicDataState;
          // Update local cache
          await AsyncStorage.setItem(this.getKey(), JSON.stringify(remoteData));
          return remoteData;
        }
      } catch (err) {
        console.warn('Firestore fetch failed, falling back to local storage:', err);
      }
    }

    // 2. Try fetching from AsyncStorage local cache
    try {
      const localStr = await AsyncStorage.getItem(this.getKey());
      if (localStr) {
        const parsed = JSON.parse(localStr);
        if (userEmail && parsed.profile) {
          parsed.profile.email = userEmail;
        }
        return parsed;
      }
    } catch (err) {
      console.warn('AsyncStorage read failed:', err);
    }

    // 3. Fallback to default initial state and personalize email if logged in
    const initialData = JSON.parse(JSON.stringify(DEFAULT_INITIAL_DATA));
    if (userEmail) {
      initialData.profile.email = userEmail;
      initialData.profile.name = userEmail.split('@')[0].replace('.', ' ').toUpperCase();
    }

    await this.saveAcademicData(initialData);
    return initialData;
  }

  static async saveAcademicData(data: AcademicDataState): Promise<void> {
    const key = this.getKey();
    const uid = auth.currentUser?.uid;

    // Save locally
    await AsyncStorage.setItem(key, JSON.stringify(data));

    // Save to Firestore if authenticated
    if (uid && db) {
      try {
        const userDocRef = doc(db, 'users', uid);
        await setDoc(userDocRef, data, { merge: true });
      } catch (err) {
        console.warn('Firestore sync failed:', err);
      }
    }
  }
}
