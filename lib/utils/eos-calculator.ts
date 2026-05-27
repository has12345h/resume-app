/**
 * End of Service Benefits Calculator
 * حاسبة مكافأة نهاية الخدمة
 * 
 * Based on Saudi Labor Law Articles: 84, 85, 87, 88
 * 
 * Rules:
 * - First 5 years: Half month salary per year
 * - After 5 years: Full month salary per year
 * 
 * Resignation adjustments:
 * - Less than 2 years: No entitlement
 * - 2-5 years: 1/3 of entitlement
 * - 5-10 years: 2/3 of entitlement
 * - More than 10 years: Full entitlement
 */

export type TerminationType = 'resignation' | 'termination' | 'end_of_contract' | 'retirement' | 'death'

export interface EOSCalculation {
  totalYears: number
  totalMonths: number
  totalDays: number
  lastSalary: number
  baseAmount: number
  adjustedAmount: number
  adjustmentReason: string
  adjustmentFactor: number
  terminationType: TerminationType
  leaveBalanceAmount: number
  otherDues: number
  totalAmount: number
  breakdown: {
    first5Years: number
    after5Years: number
  }
}

export interface ServicePeriod {
  years: number
  months: number
  days: number
  totalDays: number
}

/**
 * Calculate service period from hire date to end date
 */
export function calculateServicePeriod(hireDate: Date, endDate: Date): ServicePeriod {
  const totalDays = Math.floor((endDate.getTime() - hireDate.getTime()) / (1000 * 60 * 60 * 24))
  
  const years = Math.floor(totalDays / 365)
  const remainingDays = totalDays % 365
  const months = Math.floor(remainingDays / 30)
  const days = remainingDays % 30

  return {
    years,
    months,
    days,
    totalDays,
  }
}

/**
 * Calculate EOS benefits
 * @param lastSalary - Last basic salary + housing allowance
 * @param hireDate - Employment start date
 * @param endDate - Employment end date
 * @param terminationType - Type of termination
 * @param leaveBalance - Remaining leave days
 * @param otherDues - Other amounts due (advances returned, etc.)
 */
export function calculateEOS(
  lastSalary: number,
  hireDate: Date,
  endDate: Date,
  terminationType: TerminationType,
  leaveBalance: number = 0,
  otherDues: number = 0
): EOSCalculation {
  const service = calculateServicePeriod(hireDate, endDate)
  const totalYears = service.years + (service.months / 12) + (service.days / 365)

  // Calculate daily salary
  const dailySalary = lastSalary / 30

  // Calculate base EOS amount
  let first5Years = 0
  let after5Years = 0

  if (totalYears <= 5) {
    // First 5 years: half month per year
    first5Years = totalYears * (lastSalary / 2)
  } else {
    // First 5 years + remaining years
    first5Years = 5 * (lastSalary / 2) // 2.5 months for first 5 years
    after5Years = (totalYears - 5) * lastSalary // Full month per year after 5 years
  }

  const baseAmount = first5Years + after5Years

  // Determine adjustment factor based on termination type and service
  let adjustmentFactor = 1
  let adjustmentReason = ''

  if (terminationType === 'resignation') {
    if (totalYears < 2) {
      adjustmentFactor = 0
      adjustmentReason = 'لا تستحق مكافأة - الخدمة أقل من سنتين'
    } else if (totalYears >= 2 && totalYears < 5) {
      adjustmentFactor = 1 / 3
      adjustmentReason = 'ثلث المكافأة - الخدمة بين 2-5 سنوات'
    } else if (totalYears >= 5 && totalYears < 10) {
      adjustmentFactor = 2 / 3
      adjustmentReason = 'ثلثي المكافأة - الخدمة بين 5-10 سنوات'
    } else {
      adjustmentFactor = 1
      adjustmentReason = 'المكافأة كاملة - الخدمة أكثر من 10 سنوات'
    }
  } else if (terminationType === 'termination') {
    // Check if termination is for valid reason (Article 80)
    // For now, assume full entitlement unless flagged otherwise
    adjustmentFactor = 1
    adjustmentReason = 'المكافأة كاملة - إنهاء من قبل صاحب العمل'
  } else if (terminationType === 'end_of_contract' || terminationType === 'retirement' || terminationType === 'death') {
    adjustmentFactor = 1
    adjustmentReason = 'المكافأة كاملة'
  }

  const adjustedAmount = Math.round(baseAmount * adjustmentFactor * 100) / 100

  // Calculate leave balance compensation
  const leaveBalanceAmount = Math.round(leaveBalance * dailySalary * 100) / 100

  // Total amount
  const totalAmount = Math.round((adjustedAmount + leaveBalanceAmount + otherDues) * 100) / 100

  return {
    totalYears: service.years,
    totalMonths: service.months,
    totalDays: service.days,
    lastSalary,
    baseAmount: Math.round(baseAmount * 100) / 100,
    adjustedAmount,
    adjustmentReason,
    adjustmentFactor,
    terminationType,
    leaveBalanceAmount,
    otherDues,
    totalAmount,
    breakdown: {
      first5Years: Math.round(first5Years * 100) / 100,
      after5Years: Math.round(after5Years * 100) / 100,
    },
  }
}

/**
 * Format currency for display
 */
export function formatCurrency(amount: number, locale: string = 'ar-SA'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'SAR',
  }).format(amount)
}

/**
 * Get termination type label
 */
export function getTerminationTypeLabel(type: TerminationType, locale: 'ar' | 'en'): string {
  const labels: Record<TerminationType, { ar: string; en: string }> = {
    resignation: { ar: 'استقالة', en: 'Resignation' },
    termination: { ar: 'فصل', en: 'Termination' },
    end_of_contract: { ar: 'انتهاء عقد', en: 'End of Contract' },
    retirement: { ar: 'تقاعد', en: 'Retirement' },
    death: { ar: 'وفاة', en: 'Death' },
  }
  return labels[type][locale]
}
