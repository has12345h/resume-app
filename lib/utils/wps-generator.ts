/**
 * Wage Protection System (WPS) File Generator
 * مولد ملفات نظام حماية الأجور
 * 
 * Based on Ministry of Human Resources and Social Development specifications
 */

export interface WPSRecord {
  employeeId: string
  employeeName: string
  nationalId: string
  bankCode: string
  bankAccountOrIBAN: string
  basicSalary: number
  housingAllowance: number
  otherAllowances: number
  deductions: number
  netSalary: number
}

export interface WPSFileHeader {
  companyMOLNumber: string
  companyBankCode: string
  paymentMonth: number
  paymentYear: number
  totalRecords: number
  totalAmount: number
  fileCreationDate: string
}

export interface WPSFile {
  header: WPSFileHeader
  records: WPSRecord[]
  fileContent: string
  fileName: string
}

/**
 * Generate WPS file content
 * Format: SIF (Salary Information File)
 */
export function generateWPSFile(
  header: WPSFileHeader,
  records: WPSRecord[]
): WPSFile {
  const lines: string[] = []

  // Header Record (EDH - Employer Data Header)
  const headerLine = [
    'EDH', // Record Type
    header.companyMOLNumber.padStart(15, '0'), // MOL Registration Number
    header.companyBankCode.padStart(4, '0'), // Bank Code
    `${header.paymentYear}${header.paymentMonth.toString().padStart(2, '0')}`, // Payment Period YYYYMM
    header.totalRecords.toString().padStart(6, '0'), // Total Records
    Math.round(header.totalAmount * 100).toString().padStart(15, '0'), // Total Amount (in halalas)
    header.fileCreationDate.replace(/-/g, ''), // Creation Date YYYYMMDD
  ].join(',')

  lines.push(headerLine)

  // Employee Records (EDR - Employee Data Record)
  records.forEach((record, index) => {
    const recordLine = [
      'EDR', // Record Type
      (index + 1).toString().padStart(6, '0'), // Sequence Number
      record.nationalId.padStart(15, '0'), // National ID / Iqama Number
      record.employeeName.substring(0, 50).padEnd(50, ' '), // Employee Name
      record.bankCode.padStart(4, '0'), // Employee Bank Code
      record.bankAccountOrIBAN.padStart(24, '0'), // IBAN or Account Number
      Math.round(record.basicSalary * 100).toString().padStart(12, '0'), // Basic Salary
      Math.round(record.housingAllowance * 100).toString().padStart(12, '0'), // Housing Allowance
      Math.round(record.otherAllowances * 100).toString().padStart(12, '0'), // Other Allowances
      Math.round(record.deductions * 100).toString().padStart(12, '0'), // Deductions
      Math.round(record.netSalary * 100).toString().padStart(12, '0'), // Net Salary
    ].join(',')

    lines.push(recordLine)
  })

  // Footer Record (EDF - Employer Data Footer)
  const footerLine = [
    'EDF', // Record Type
    header.totalRecords.toString().padStart(6, '0'), // Total Records
    Math.round(header.totalAmount * 100).toString().padStart(15, '0'), // Total Amount
  ].join(',')

  lines.push(footerLine)

  // Generate file name
  const fileName = `WPS_${header.companyMOLNumber}_${header.paymentYear}${header.paymentMonth.toString().padStart(2, '0')}.sif`

  return {
    header,
    records,
    fileContent: lines.join('\n'),
    fileName,
  }
}

/**
 * Validate WPS record
 */
export function validateWPSRecord(record: WPSRecord): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!record.nationalId || record.nationalId.length < 10) {
    errors.push('رقم الهوية/الإقامة غير صحيح')
  }

  if (!record.bankAccountOrIBAN || record.bankAccountOrIBAN.length < 10) {
    errors.push('رقم الحساب البنكي/الآيبان غير صحيح')
  }

  if (record.netSalary <= 0) {
    errors.push('صافي الراتب يجب أن يكون أكبر من صفر')
  }

  if (record.basicSalary <= 0) {
    errors.push('الراتب الأساسي يجب أن يكون أكبر من صفر')
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}

/**
 * Get Saudi bank codes
 */
export const SAUDI_BANK_CODES: Record<string, { code: string; nameAr: string; nameEn: string }> = {
  RJHI: { code: '0080', nameAr: 'مصرف الراجحي', nameEn: 'Al Rajhi Bank' },
  NCB: { code: '0010', nameAr: 'البنك الأهلي', nameEn: 'Al Ahli Bank' },
  SABB: { code: '0045', nameAr: 'البنك السعودي البريطاني', nameEn: 'SABB' },
  RIBL: { code: '0020', nameAr: 'بنك الرياض', nameEn: 'Riyad Bank' },
  ARNB: { code: '0055', nameAr: 'البنك العربي الوطني', nameEn: 'Arab National Bank' },
  BJAZ: { code: '0060', nameAr: 'بنك الجزيرة', nameEn: 'Bank Al Jazira' },
  SAIB: { code: '0065', nameAr: 'البنك السعودي للاستثمار', nameEn: 'Saudi Investment Bank' },
  BSFR: { code: '0050', nameAr: 'بنك السعودي الفرنسي', nameEn: 'Banque Saudi Fransi' },
  ALBI: { code: '0070', nameAr: 'البنك الأول', nameEn: 'Alawwal Bank' },
  AAAL: { code: '0075', nameAr: 'البلاد', nameEn: 'Bank Albilad' },
  INMA: { code: '0085', nameAr: 'بنك الإنماء', nameEn: 'Alinma Bank' },
}

/**
 * Get bank name by code
 */
export function getBankName(code: string, locale: 'ar' | 'en'): string {
  const bank = Object.values(SAUDI_BANK_CODES).find((b) => b.code === code)
  if (!bank) return code
  return locale === 'ar' ? bank.nameAr : bank.nameEn
}
