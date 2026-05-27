/**
 * Leave Calculator based on Saudi Labor Law
 * حاسبة الإجازات حسب نظام العمل السعودي
 */

export interface LeaveEntitlement {
  code: string
  nameAr: string
  nameEn: string
  defaultDays: number
  isPaid: boolean
  requiresAttachment: boolean
  genderSpecific?: 'male' | 'female'
  maxConsecutiveDays?: number
  notes?: string
}

// Saudi Labor Law Leave Types
export const SAUDI_LEAVE_TYPES: LeaveEntitlement[] = [
  {
    code: 'ANNUAL',
    nameAr: 'إجازة سنوية',
    nameEn: 'Annual Leave',
    defaultDays: 21, // Increases to 30 after 5 years
    isPaid: true,
    requiresAttachment: false,
    notes: '21 يوم للموظف الذي أمضى أقل من 5 سنوات، 30 يوم بعد 5 سنوات',
  },
  {
    code: 'SICK',
    nameAr: 'إجازة مرضية',
    nameEn: 'Sick Leave',
    defaultDays: 120, // 30 full + 60 at 75% + 30 unpaid
    isPaid: true,
    requiresAttachment: true,
    notes: '30 يوم بأجر كامل + 60 يوم بثلاثة أرباع الأجر + 30 يوم بدون أجر',
  },
  {
    code: 'MARRIAGE',
    nameAr: 'إجازة زواج',
    nameEn: 'Marriage Leave',
    defaultDays: 5,
    isPaid: true,
    requiresAttachment: true,
  },
  {
    code: 'DEATH',
    nameAr: 'إجازة وفاة',
    nameEn: 'Bereavement Leave',
    defaultDays: 5, // For first-degree relatives
    isPaid: true,
    requiresAttachment: true,
    notes: 'للأقارب من الدرجة الأولى',
  },
  {
    code: 'MATERNITY',
    nameAr: 'إجازة أمومة',
    nameEn: 'Maternity Leave',
    defaultDays: 70,
    isPaid: true,
    requiresAttachment: true,
    genderSpecific: 'female',
    notes: '4 أسابيع قبل الوضع + 6 أسابيع بعد الوضع',
  },
  {
    code: 'PATERNITY',
    nameAr: 'إجازة أبوة',
    nameEn: 'Paternity Leave',
    defaultDays: 3,
    isPaid: true,
    requiresAttachment: true,
    genderSpecific: 'male',
  },
  {
    code: 'HAJJ',
    nameAr: 'إجازة حج',
    nameEn: 'Hajj Leave',
    defaultDays: 15,
    isPaid: true,
    requiresAttachment: true,
    notes: 'مرة واحدة خلال فترة الخدمة لمن لم يؤدِ الحج',
  },
  {
    code: 'IDDAH',
    nameAr: 'إجازة عدة',
    nameEn: 'Iddah Leave',
    defaultDays: 130, // 4 months and 10 days
    isPaid: true,
    requiresAttachment: true,
    genderSpecific: 'female',
    notes: 'للمرأة المسلمة في حال وفاة زوجها',
  },
  {
    code: 'UNPAID',
    nameAr: 'إجازة بدون راتب',
    nameEn: 'Unpaid Leave',
    defaultDays: 0,
    isPaid: false,
    requiresAttachment: false,
  },
]

/**
 * Calculate annual leave entitlement based on service years
 */
export function calculateAnnualLeaveEntitlement(serviceYears: number): number {
  return serviceYears >= 5 ? 30 : 21
}

/**
 * Calculate remaining leave balance
 */
export function calculateLeaveBalance(
  entitled: number,
  used: number,
  carriedOver: number = 0
): number {
  return entitled + carriedOver - used
}

/**
 * Calculate leave days between two dates (excluding weekends - Friday & Saturday in Saudi)
 */
export function calculateWorkingDays(
  startDate: Date,
  endDate: Date,
  excludeWeekends: boolean = true
): number {
  let count = 0
  const current = new Date(startDate)

  while (current <= endDate) {
    const dayOfWeek = current.getDay()
    // In Saudi Arabia, Friday (5) and Saturday (6) are weekend days
    if (!excludeWeekends || (dayOfWeek !== 5 && dayOfWeek !== 6)) {
      count++
    }
    current.setDate(current.getDate() + 1)
  }

  return count
}

/**
 * Calculate leave compensation amount
 */
export function calculateLeaveCompensation(
  dailySalary: number,
  leaveDays: number,
  isPaid: boolean
): number {
  if (!isPaid) return 0
  return Math.round(dailySalary * leaveDays * 100) / 100
}

/**
 * Check if employee is eligible for leave type
 */
export function isEligibleForLeave(
  leaveType: LeaveEntitlement,
  gender: 'male' | 'female',
  serviceYears: number,
  previousHajjLeave: boolean = false
): { eligible: boolean; reason?: string } {
  // Gender-specific leaves
  if (leaveType.genderSpecific && leaveType.genderSpecific !== gender) {
    return {
      eligible: false,
      reason: `هذه الإجازة مخصصة ${leaveType.genderSpecific === 'male' ? 'للرجال' : 'للنساء'} فقط`,
    }
  }

  // Hajj leave - once per employment
  if (leaveType.code === 'HAJJ' && previousHajjLeave) {
    return {
      eligible: false,
      reason: 'سبق منح إجازة الحج خلال فترة الخدمة',
    }
  }

  return { eligible: true }
}

/**
 * Calculate prorated annual leave for partial year
 */
export function calculateProratedAnnualLeave(
  totalEntitlement: number,
  monthsWorked: number
): number {
  const proratedDays = (totalEntitlement / 12) * monthsWorked
  return Math.round(proratedDays * 100) / 100
}

/**
 * Get leave type by code
 */
export function getLeaveType(code: string): LeaveEntitlement | undefined {
  return SAUDI_LEAVE_TYPES.find((lt) => lt.code === code)
}

/**
 * Calculate sick leave pay structure
 * First 30 days: 100% pay
 * Next 60 days: 75% pay
 * Next 30 days: 0% pay
 */
export function calculateSickLeavePayment(
  dailySalary: number,
  sickDays: number
): {
  fullPayDays: number
  partialPayDays: number
  unpaidDays: number
  totalAmount: number
} {
  const fullPayDays = Math.min(sickDays, 30)
  const partialPayDays = Math.min(Math.max(sickDays - 30, 0), 60)
  const unpaidDays = Math.max(sickDays - 90, 0)

  const fullPayAmount = fullPayDays * dailySalary
  const partialPayAmount = partialPayDays * dailySalary * 0.75
  const totalAmount = Math.round((fullPayAmount + partialPayAmount) * 100) / 100

  return {
    fullPayDays,
    partialPayDays,
    unpaidDays,
    totalAmount,
  }
}
