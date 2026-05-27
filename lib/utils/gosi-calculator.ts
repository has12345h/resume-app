/**
 * GOSI (General Organization for Social Insurance) Calculator
 * حاسبة التأمينات الاجتماعية السعودية
 * 
 * Rates as of 2024:
 * - Saudi employees: 9.75% employee + 11.75% employer = 21.5% total
 * - Non-Saudi employees: 2% employer only (occupational hazards)
 */

export interface GOSICalculation {
  employeeShare: number
  companyShare: number
  total: number
  isSubjectToGOSI: boolean
}

export interface GOSIRates {
  saudiEmployeeRate: number
  saudiEmployerRate: number
  nonSaudiEmployerRate: number
  maxContributionSalary: number
}

// Current GOSI rates
export const GOSI_RATES: GOSIRates = {
  saudiEmployeeRate: 0.0975, // 9.75%
  saudiEmployerRate: 0.1175, // 11.75%
  nonSaudiEmployerRate: 0.02, // 2% for occupational hazards only
  maxContributionSalary: 45000, // Maximum salary for GOSI contribution
}

/**
 * Calculate GOSI contributions for an employee
 * @param basicSalary - Base salary (not including allowances for GOSI calculation)
 * @param housingAllowance - Housing allowance (included in GOSI calculation)
 * @param isSaudi - Whether the employee is Saudi
 * @returns GOSI calculation breakdown
 */
export function calculateGOSI(
  basicSalary: number,
  housingAllowance: number,
  isSaudi: boolean
): GOSICalculation {
  // GOSI is calculated on basic salary + housing allowance
  const gosiSalary = basicSalary + housingAllowance

  // Cap at maximum contribution salary
  const cappedSalary = Math.min(gosiSalary, GOSI_RATES.maxContributionSalary)

  if (!isSaudi) {
    // Non-Saudi: Only employer pays 2% for occupational hazards
    return {
      employeeShare: 0,
      companyShare: Math.round(cappedSalary * GOSI_RATES.nonSaudiEmployerRate * 100) / 100,
      total: Math.round(cappedSalary * GOSI_RATES.nonSaudiEmployerRate * 100) / 100,
      isSubjectToGOSI: true,
    }
  }

  // Saudi employee
  const employeeShare = Math.round(cappedSalary * GOSI_RATES.saudiEmployeeRate * 100) / 100
  const companyShare = Math.round(cappedSalary * GOSI_RATES.saudiEmployerRate * 100) / 100

  return {
    employeeShare,
    companyShare,
    total: employeeShare + companyShare,
    isSubjectToGOSI: true,
  }
}

/**
 * Calculate monthly GOSI for payroll
 */
export function calculateMonthlyGOSI(
  employees: Array<{
    basicSalary: number
    housingAllowance: number
    isSaudi: boolean
  }>
): {
  totalEmployeeShare: number
  totalCompanyShare: number
  total: number
  breakdown: GOSICalculation[]
} {
  const breakdown = employees.map((emp) =>
    calculateGOSI(emp.basicSalary, emp.housingAllowance, emp.isSaudi)
  )

  const totalEmployeeShare = breakdown.reduce((sum, calc) => sum + calc.employeeShare, 0)
  const totalCompanyShare = breakdown.reduce((sum, calc) => sum + calc.companyShare, 0)

  return {
    totalEmployeeShare: Math.round(totalEmployeeShare * 100) / 100,
    totalCompanyShare: Math.round(totalCompanyShare * 100) / 100,
    total: Math.round((totalEmployeeShare + totalCompanyShare) * 100) / 100,
    breakdown,
  }
}

/**
 * Format GOSI rate as percentage string
 */
export function formatGOSIRate(rate: number): string {
  return `${(rate * 100).toFixed(2)}%`
}

/**
 * Get GOSI contribution summary text
 */
export function getGOSISummary(isSaudi: boolean): string {
  if (isSaudi) {
    return `الموظف: ${formatGOSIRate(GOSI_RATES.saudiEmployeeRate)} | الشركة: ${formatGOSIRate(GOSI_RATES.saudiEmployerRate)}`
  }
  return `الشركة فقط: ${formatGOSIRate(GOSI_RATES.nonSaudiEmployerRate)} (مخاطر العمل)`
}
