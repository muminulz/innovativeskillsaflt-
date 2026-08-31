import { AppState, Enrollment, Withdrawal } from '../types';
import { CONFIG_SETTINGS } from '../data/courses';

export const STORAGE_KEY = 'innovative_affiliate_v6';
const AUTO_COMPLETE_MS = (CONFIG_SETTINGS.AUTO_COMPLETE_HOURS || 35) * 60 * 60 * 1000;

/**
 * Validates course price according to strict business logic:
 * - Must be a finite number
 * - Must be > 0
 * - Must be <= CONFIG_SETTINGS.MAX_COURSE_PRICE (৳100,000)
 */
export function isValidPrice(price: any): boolean {
  if (price === null || price === undefined || price === '') return false;
  const num = Number(price);
  if (!Number.isFinite(num)) return false;
  if (num <= 0) return false;
  if (num > CONFIG_SETTINGS.MAX_COURSE_PRICE) return false;
  return true;
}

/**
 * Internal gift calculation formula (confidential internal calculation rate)
 * Clamped and rounded to clean integer
 */
export function calculateEnrollmentGift(price: number): number {
  if (!isValidPrice(price)) return 0;
  const rawGift = price * CONFIG_SETTINGS.GIFT_CALCULATION_RATE;
  return Math.round(rawGift);
}

/**
 * Calculates milestone bonus based on total earned gifts
 */
export function calculateMilestoneBonus(totalEarnedGift: number): number {
  if (!Number.isFinite(totalEarnedGift) || totalEarnedGift < 0) return 0;
  if (totalEarnedGift >= CONFIG_SETTINGS.MILESTONE_TARGET_AMOUNT) {
    return CONFIG_SETTINGS.MILESTONE_BONUS_AMOUNT;
  }
  return 0;
}

/**
 * Checks if two ISO date strings belong to the same local calendar day
 */
export function isSameDay(date1Str: string, date2: Date = new Date()): boolean {
  try {
    const d1 = new Date(date1Str);
    return (
      d1.getFullYear() === date2.getFullYear() &&
      d1.getMonth() === date2.getMonth() &&
      d1.getDate() === date2.getDate()
    );
  } catch {
    return false;
  }
}

/**
 * Sanitizes and cleans the application state from local storage or raw inputs.
 * Also performs automatic 35-hour auto-approval for pending withdrawals.
 */
export function cleanState(raw: any): AppState {
  if (!raw || typeof raw !== 'object') {
    return {
      name: '',
      onboarded: false,
      enrollments: [],
      withdrawals: []
    };
  }

  const name = typeof raw.name === 'string' ? raw.name.trim() : '';
  const onboarded = Boolean(raw.onboarded && name.length > 0);
  const lastWelcomeDate = typeof raw.lastWelcomeDate === 'string' ? raw.lastWelcomeDate : undefined;
  const userPhone = typeof raw.userPhone === 'string' ? raw.userPhone : undefined;

  const nowMs = Date.now();

  // 1. Clean and validate withdrawals first (checking 35-hour auto completion)
  const validWithdrawals: Withdrawal[] = [];
  const seenWithdrawalIds = new Set<string>();
  const pendingStudentIds = new Set<string>();
  const completedStudentIds = new Set<string>();

  if (Array.isArray(raw.withdrawals)) {
    for (const item of raw.withdrawals) {
      if (!item || typeof item !== 'object') continue;
      const id = String(item.id || 'wth_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7)).trim();
      if (seenWithdrawalIds.has(id)) continue;
      seenWithdrawalIds.add(id);

      const amount = Number(item.amount);
      const date = item.date && !isNaN(Date.parse(item.date)) ? new Date(item.date).toISOString() : new Date().toISOString();
      const reqTimeMs = new Date(date).getTime();
      let status: 'PENDING' | 'APPROVED' | 'REJECTED' = item.status === 'APPROVED' ? 'APPROVED' : item.status === 'REJECTED' ? 'REJECTED' : 'PENDING';
      let completedAt = item.completedAt;

      // 35-Hour Auto-Completion Logic:
      // If pending and 35 hours have passed since request date, mark as APPROVED automatically!
      if (status === 'PENDING' && (nowMs - reqTimeMs >= AUTO_COMPLETE_MS)) {
        status = 'APPROVED';
        completedAt = new Date(reqTimeMs + AUTO_COMPLETE_MS).toISOString();
      }

      const studentIds: string[] = Array.isArray(item.studentIds) ? item.studentIds.map(String) : [];

      if (Number.isFinite(amount) && amount > 0) {
        validWithdrawals.push({
          id,
          amount,
          status,
          date,
          completedAt,
          studentIds,
          studentNames: Array.isArray(item.studentNames) ? item.studentNames : undefined,
          notes: typeof item.notes === 'string' ? item.notes : undefined
        });

        // Track student IDs in states
        for (const sid of studentIds) {
          if (status === 'PENDING') {
            pendingStudentIds.add(sid);
          } else if (status === 'APPROVED') {
            completedStudentIds.add(sid);
          }
        }
      }
    }
  }

  // 2. Clean and validate enrollments (assigning giftAmount and status)
  const validEnrollments: Enrollment[] = [];
  const seenIds = new Set<string>();

  if (Array.isArray(raw.enrollments)) {
    for (const item of raw.enrollments) {
      if (!item || typeof item !== 'object') continue;
      const id = String(item.id || 'enr_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7)).trim();
      if (seenIds.has(id)) continue;
      seenIds.add(id);

      const studentName = String(item.name || '').trim();
      const phone = String(item.phone || '').trim();
      const course = String(item.course || '').trim();
      const price = Number(item.price);
      const date = item.date && !isNaN(Date.parse(item.date)) ? new Date(item.date).toISOString() : new Date().toISOString();
      const giftAmount = calculateEnrollmentGift(price);

      let status: 'AVAILABLE' | 'PENDING' | 'COMPLETED' = 'AVAILABLE';
      let withdrawalId = item.withdrawalId;

      if (completedStudentIds.has(id)) {
        status = 'COMPLETED';
      } else if (pendingStudentIds.has(id)) {
        status = 'PENDING';
      }

      if (studentName && isValidPrice(price)) {
        validEnrollments.push({
          id,
          name: studentName,
          phone,
          course: course || 'Innovative Course',
          price,
          date,
          giftAmount,
          status,
          withdrawalId
        });
      }
    }
  }

  return {
    name,
    onboarded,
    enrollments: validEnrollments,
    withdrawals: validWithdrawals,
    lastWelcomeDate,
    userPhone
  };
}

/**
 * Calculates all financial metrics including daily earnings and student status counts
 */
export function calculateFinancials(state: AppState) {
  const clean = cleanState(state);
  const now = new Date();

  let totalEnrollmentValue = 0;
  let earnedGift = 0;

  let todayEarnedGift = 0;
  let todayEnrollmentsCount = 0;
  let todayEnrollmentValue = 0;

  const availableEnrollments: Enrollment[] = [];
  const pendingEnrollments: Enrollment[] = [];
  const completedEnrollments: Enrollment[] = [];

  for (const enrollment of clean.enrollments) {
    if (isValidPrice(enrollment.price)) {
      const gift = calculateEnrollmentGift(enrollment.price);
      totalEnrollmentValue += enrollment.price;
      earnedGift += gift;

      // Daily Earning check
      if (isSameDay(enrollment.date, now)) {
        todayEarnedGift += gift;
        todayEnrollmentsCount += 1;
        todayEnrollmentValue += enrollment.price;
      }

      // Status classification
      if (enrollment.status === 'PENDING') {
        pendingEnrollments.push(enrollment);
      } else if (enrollment.status === 'COMPLETED') {
        completedEnrollments.push(enrollment);
      } else {
        availableEnrollments.push(enrollment);
      }
    }
  }

  // Milestone Bonus
  const milestoneBonus = calculateMilestoneBonus(earnedGift);

  // Pending vs Approved withdrawals calculation
  let pendingWithdrawal = 0;
  let approvedWithdrawal = 0;

  for (const w of clean.withdrawals) {
    if (w.status === 'PENDING' && Number.isFinite(w.amount)) {
      pendingWithdrawal += w.amount;
    } else if (w.status === 'APPROVED' && Number.isFinite(w.amount)) {
      approvedWithdrawal += w.amount;
    }
  }

  // Available balance: sum of gift of AVAILABLE enrollments (plus milestone bonus if applicable)
  // Or gross available: earnedGift + bonus - pendingWithdrawal - approvedWithdrawal
  const grossAvailable = earnedGift + milestoneBonus - pendingWithdrawal - approvedWithdrawal;
  const availableBalance = Math.max(0, grossAvailable);

  // Milestone Progress
  const milestoneTarget = CONFIG_SETTINGS.MILESTONE_TARGET_AMOUNT;
  const milestoneProgress = Math.min(100, Math.round((earnedGift / milestoneTarget) * 100));
  const milestoneRemaining = Math.max(0, milestoneTarget - earnedGift);
  const isMilestoneAchieved = earnedGift >= milestoneTarget;

  return {
    totalEnrollmentsCount: clean.enrollments.length,
    totalEnrollmentValue,
    earnedGift,
    todayEarnedGift,
    todayEnrollmentsCount,
    todayEnrollmentValue,
    milestoneBonus,
    pendingWithdrawal,
    approvedWithdrawal,
    availableBalance,
    milestoneTarget,
    milestoneProgress,
    milestoneRemaining,
    isMilestoneAchieved,
    availableEnrollments,
    pendingEnrollments,
    completedEnrollments
  };
}

/**
 * Loads state safely from LocalStorage with legacy migration and auto-repair
 */
export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const legacyV5 = localStorage.getItem('innovative_affiliate_v5');
      const legacyV4 = localStorage.getItem('innovative_affiliate_v4');
      const legacyAny = legacyV5 || legacyV4;
      if (legacyAny) {
        const parsedLegacy = JSON.parse(legacyAny);
        const cleanedLegacy = cleanState(parsedLegacy);
        saveState(cleanedLegacy);
        return cleanedLegacy;
      }
      return {
        name: '',
        onboarded: false,
        enrollments: [],
        withdrawals: []
      };
    }
    const parsed = JSON.parse(raw);
    const cleaned = cleanState(parsed);
    // Persist cleaned state if 35-hour transitions occurred
    saveState(cleaned);
    return cleaned;
  } catch (err) {
    console.error('Failed to load state from localStorage:', err);
    return {
      name: '',
      onboarded: false,
      enrollments: [],
      withdrawals: []
    };
  }
}

/**
 * Saves state safely to LocalStorage
 */
export function saveState(state: AppState): void {
  try {
    const cleaned = cleanState(state);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cleaned));
  } catch (err) {
    console.error('Failed to save state to localStorage:', err);
  }
}

/**
 * Adds a new enrollment safely
 */
export function addEnrollment(
  currentState: AppState,
  data: { name: string; phone: string; course: string; price: number }
): { newState: AppState; enrollment: Enrollment } {
  if (!isValidPrice(data.price)) {
    throw new Error('কোর্সের ফি সঠিক ও গ্রহণযোগ্য নয়');
  }

  const enrollment: Enrollment = {
    id: 'enr_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
    name: data.name.trim(),
    phone: data.phone.trim(),
    course: data.course.trim(),
    price: Math.round(data.price),
    date: new Date().toISOString(),
    giftAmount: calculateEnrollmentGift(data.price),
    status: 'AVAILABLE'
  };

  const newState: AppState = {
    ...currentState,
    enrollments: [enrollment, ...currentState.enrollments]
  };

  saveState(newState);
  return { newState, enrollment };
}

/**
 * Deletes an enrollment record safely
 */
export function deleteEnrollment(currentState: AppState, enrollmentId: string): AppState {
  const filtered = currentState.enrollments.filter((e) => e.id !== enrollmentId);
  const newState: AppState = {
    ...currentState,
    enrollments: filtered
  };
  saveState(newState);
  return newState;
}

/**
 * Clears all enrollment history and withdrawals
 */
export function clearAllHistory(currentState: AppState): AppState {
  const newState: AppState = {
    ...currentState,
    enrollments: [],
    withdrawals: []
  };
  saveState(newState);
  return newState;
}

/**
 * Submits a student-based withdrawal request:
 * - Moves selected students to 'PENDING'
 * - Creates a Withdrawal entry with the exact sum of gifts
 * - Sets the 35-hour timer baseline
 */
export function requestWithdrawalForStudents(
  currentState: AppState,
  studentIds: string[],
  notes?: string
): { newState: AppState; withdrawal: Withdrawal; selectedEnrollments: Enrollment[] } {
  if (!studentIds || studentIds.length === 0) {
    throw new Error('অনুগ্রহ করে কমপক্ষে একজন শিক্ষার্থী নির্বাচন করুন।');
  }

  const clean = cleanState(currentState);
  const selectedEnrollments = clean.enrollments.filter(
    (e) => studentIds.includes(e.id) && e.status === 'AVAILABLE'
  );

  if (selectedEnrollments.length === 0) {
    throw new Error('নির্বাচিত শিক্ষার্থীদের কোনো উপলব্ধ হাদিয়া পাওয়া যায়নি বা তারা ইতিমধ্যে রিকোয়েস্ট করা হয়েছে।');
  }

  let totalClaimAmount = 0;
  const studentNames: string[] = [];
  const withdrawalId = 'wth_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7);

  for (const e of selectedEnrollments) {
    const gift = calculateEnrollmentGift(e.price);
    totalClaimAmount += gift;
    studentNames.push(e.name);
  }

  const withdrawal: Withdrawal = {
    id: withdrawalId,
    amount: totalClaimAmount,
    status: 'PENDING',
    date: new Date().toISOString(),
    studentIds: selectedEnrollments.map((e) => e.id),
    studentNames,
    notes
  };

  // Update enrollment statuses to PENDING
  const updatedEnrollments = clean.enrollments.map((e) => {
    if (studentIds.includes(e.id)) {
      return {
        ...e,
        status: 'PENDING' as const,
        withdrawalId
      };
    }
    return e;
  });

  const newState: AppState = {
    ...clean,
    enrollments: updatedEnrollments,
    withdrawals: [withdrawal, ...clean.withdrawals]
  };

  saveState(newState);
  return { newState, withdrawal, selectedEnrollments };
}

/**
 * Builds a comprehensive, detailed WhatsApp message with exact student enrollment dates & times
 */
export function buildDetailedWithdrawalMessage(
  affiliateName: string,
  selectedEnrollments: Enrollment[],
  totalClaimAmount: number,
  remainingBalance: number
): string {
  const reqDate = new Date();
  const formattedReqDate = reqDate.toLocaleString('bn-BD', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    hour12: true
  });

  const studentListLines = selectedEnrollments.map((item, index) => {
    const gift = calculateEnrollmentGift(item.price);
    const itemDate = new Date(item.date).toLocaleString('bn-BD', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      hour12: true
    });
    return `${index + 1}. শিক্ষার্থী: ${item.name} (${item.phone})\n   • কোর্স: ${item.course}\n   • কোর্স ফি: ৳${item.price.toLocaleString('en-US')}\n   • অর্জিত হাদিয়া: ৳${gift.toLocaleString('en-US')}\n   • ভর্তির সময়: ${itemDate}`;
  }).join('\n\n');

  return `আসসালামু আলাইকুম Innovative Skills Team,

আমি আমার Affiliate অর্জিত হাদিয়া গ্রহণের জন্য একটি Request পাঠাচ্ছি।

👤 Affiliate Name: ${affiliateName}
📅 Request Time: ${formattedReqDate}
💰 মোট Claimed হাদিয়া: ৳${totalClaimAmount.toLocaleString('en-US')}
👥 নির্বাচিত শিক্ষার্থী সংখ্যা: ${selectedEnrollments.length} জন

📋 বিস্তারিত শিক্ষার্থীদের তালিকা ও ভর্তির বিবরণ:
${studentListLines}

💫 বর্তমান অবশিষ্ট Balance: ৳${remainingBalance.toLocaleString('en-US')}

অনুগ্রহ করে আমার Request টি Review করে প্রক্রিয়াটি সম্পন্ন করবেন।

ধন্যবাদ,
${affiliateName} | Innovative Skills Affiliate`;
}

/**
 * Formats currency in Bangladeshi Taka style with English/Bengali number clarity
 */
export function formatTaka(amount: number): string {
  if (!Number.isFinite(amount)) return '৳0';
  return '৳' + Math.round(amount).toLocaleString('en-US');
}

/**
 * Formats dates into friendly Bangla format
 */
export function formatBanglaDate(isoDate: string): string {
  try {
    const date = new Date(isoDate);
    return date.toLocaleDateString('bn-BD', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  } catch {
    return isoDate;
  }
}

/**
 * Formats full date and time in Bangla
 */
export function formatBanglaDateTime(isoDate: string): string {
  try {
    const date = new Date(isoDate);
    return date.toLocaleString('bn-BD', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      hour12: true
    });
  } catch {
    return isoDate;
  }
}

/**
 * Calculates remaining status and progress for withdrawal request
 */
export function get35HourRemaining(isoDate: string): { isCompleted: boolean; text: string; percent: number } {
  try {
    const reqTime = new Date(isoDate).getTime();
    const elapsed = Date.now() - reqTime;
    const remainingMs = AUTO_COMPLETE_MS - elapsed;

    if (remainingMs <= 0) {
      return { isCompleted: true, text: 'সম্পন্ন হয়েছে', percent: 100 };
    }

    const percent = Math.min(100, Math.max(0, Math.round((elapsed / AUTO_COMPLETE_MS) * 100)));

    return {
      isCompleted: false,
      text: 'কার্যক্রম চলমান',
      percent
    };
  } catch {
    return { isCompleted: false, text: 'কার্যক্রম চলমান', percent: 0 };
  }
}
