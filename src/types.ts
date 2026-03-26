export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: 'employee' | 'manager' | 'admin';
  skills: string[];
  bio: string;
  photoURL?: string;
  createdAt: number;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  requiredSkills: string[];
  postedBy: string; // manager uid
  postedByName: string;
  status: 'open' | 'in-progress' | 'completed' | 'cancelled';
  createdAt: number;
  deadline?: number;
  reward?: string;
  category: string;
}

export interface Application {
  id: string;
  taskId: string;
  applicantId: string;
  applicantName: string;
  status: 'pending' | 'accepted' | 'rejected';
  appliedAt: number;
  message: string;
}

export interface Feedback {
  id: string;
  taskId: string;
  fromUid: string;
  toUid: string;
  rating: number; // 1-5
  comment: string;
  createdAt: number;
}
