export interface Enrollment {
  id: string;
  name: string;
  phone: string;
  course: string;
  price: number;
  date: string; // ISO date string
  giftAmount?: number; // Calculated earned hadiya for this enrollment
  status?: 'AVAILABLE' | 'PENDING' | 'COMPLETED';
  withdrawalId?: string;
}

export type WithdrawalStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface Withdrawal {
  id: string;
  amount: number;
  status: WithdrawalStatus;
  date: string; // ISO date string when requested
  completedAt?: string; // ISO date string when 35h elapsed or approved
  studentIds: string[]; // Enrolled student IDs claimed in this withdrawal
  studentNames?: string[];
  notes?: string;
}

export interface AppState {
  name: string;
  onboarded: boolean;
  enrollments: Enrollment[];
  withdrawals: Withdrawal[];
  lastWelcomeDate?: string;
  userPhone?: string;
}

export interface Course {
  id: string;
  title: string;
  banglaTitle: string;
  type: 'Live (Online)' | 'Live (Offline)' | 'Pre-Recorded';
  category: 'ai' | 'web' | 'app' | 'data' | 'research' | 'cyber' | 'design' | 'other';
  categoryBangla: string;
  regularFee?: number;
  fee: number;
  discountPercent?: string;
  batch?: string;
  seatsInfo?: string;
  duration: string;
  lectures: string;
  link: string;
  description: string;
  highlights: string[];
  badge?: string;
  featured?: boolean;
}

export type ActiveTab = 'home' | 'new-enrollment' | 'calculator' | 'history' | 'withdraw' | 'courses' | 'guide';

export type ModalType = 'alert' | 'confirm' | 'welcome' | 'course-detail' | 'config-url' | 'none';

export interface ModalConfig {
  isOpen: boolean;
  type: ModalType;
  icon?: string;
  title: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  courseData?: Course;
  customData?: any;
}
