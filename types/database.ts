// Database Types for Saudi HR System

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

// Enums
export type SubscriptionStatus = 'trial' | 'active' | 'expired' | 'cancelled'
export type Gender = 'male' | 'female'
export type MaritalStatus = 'single' | 'married' | 'divorced' | 'widowed'
export type ContractType = 'permanent' | 'temporary' | 'part_time' | 'contract' | 'probation'
export type EmploymentStatus = 'active' | 'on_leave' | 'suspended' | 'terminated' | 'resigned'
export type DocumentStatus = 'active' | 'expired' | 'renewed'
export type LeaveStatus = 'pending' | 'approved' | 'rejected' | 'cancelled'
export type PayrollStatus = 'draft' | 'processed' | 'approved' | 'paid'
export type RequisitionStatus = 'draft' | 'open' | 'closed' | 'on_hold'
export type ApplicationStatus = 'new' | 'screening' | 'interview' | 'offer' | 'hired' | 'rejected'
export type InterviewStatus = 'scheduled' | 'completed' | 'cancelled' | 'no_show'
export type OfferStatus = 'pending' | 'accepted' | 'declined' | 'expired'
export type ReviewStatus = 'draft' | 'self_review' | 'manager_review' | 'completed'
export type LoanType = 'advance' | 'loan'
export type LoanStatus = 'active' | 'completed' | 'cancelled'
export type OvertimeStatus = 'pending' | 'approved' | 'rejected'

// Tables
export interface SubscriptionPlan {
  id: string
  name_ar: string
  name_en: string
  description_ar?: string
  description_en?: string
  price_monthly: number
  price_yearly: number
  max_employees: number
  features: Json
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Company {
  id: string
  name_ar: string
  name_en: string
  commercial_registration?: string
  tax_number?: string
  unified_number?: string
  logo_url?: string
  address_ar?: string
  address_en?: string
  city_ar?: string
  city_en?: string
  phone?: string
  email?: string
  website?: string
  gosi_registration_number?: string
  mol_registration_number?: string
  wps_bank_code?: string
  subscription_plan_id?: string
  subscription_status: SubscriptionStatus
  trial_ends_at?: string
  is_active: boolean
  settings: Json
  created_at: string
  updated_at: string
}

export interface Role {
  id: string
  company_id?: string
  name_ar: string
  name_en: string
  description_ar?: string
  description_en?: string
  permissions: Json
  is_system_role: boolean
  created_at: string
  updated_at: string
}

export interface UserProfile {
  id: string
  company_id?: string
  role_id?: string
  first_name_ar?: string
  last_name_ar?: string
  first_name_en?: string
  last_name_en?: string
  email?: string
  phone?: string
  avatar_url?: string
  preferred_language: string
  is_active: boolean
  last_login?: string
  created_at: string
  updated_at: string
}

export interface Department {
  id: string
  company_id: string
  parent_id?: string
  manager_id?: string
  name_ar: string
  name_en: string
  code?: string
  description_ar?: string
  description_en?: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Position {
  id: string
  company_id: string
  department_id?: string
  name_ar: string
  name_en: string
  code?: string
  job_description_ar?: string
  job_description_en?: string
  requirements_ar?: string
  requirements_en?: string
  salary_grade?: string
  min_salary?: number
  max_salary?: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Employee {
  id: string
  company_id: string
  user_id?: string
  employee_number: string
  first_name_ar: string
  last_name_ar: string
  first_name_en?: string
  last_name_en?: string
  national_id?: string
  passport_number?: string
  nationality?: string
  gender?: Gender
  birth_date?: string
  marital_status?: MaritalStatus
  dependents_count: number
  email?: string
  phone?: string
  emergency_contact_name?: string
  emergency_contact_phone?: string
  address_ar?: string
  address_en?: string
  city_ar?: string
  city_en?: string
  department_id?: string
  position_id?: string
  manager_id?: string
  hire_date: string
  contract_type?: ContractType
  contract_start_date?: string
  contract_end_date?: string
  probation_end_date?: string
  employment_status: EmploymentStatus
  termination_date?: string
  termination_reason?: string
  profile_photo_url?: string
  is_saudi: boolean
  bank_name?: string
  bank_account?: string
  iban?: string
  notes?: string
  created_at: string
  updated_at: string
}

export interface SalaryStructure {
  id: string
  employee_id: string
  basic_salary: number
  housing_allowance: number
  transportation_allowance: number
  other_allowances: Json
  effective_date: string
  is_current: boolean
  created_at: string
  updated_at: string
}

export interface DocumentType {
  id: string
  company_id?: string
  name_ar: string
  name_en: string
  requires_expiry: boolean
  reminder_days: number
  is_system_type: boolean
  created_at: string
}

export interface EmployeeDocument {
  id: string
  employee_id: string
  document_type_id?: string
  document_number?: string
  issue_date?: string
  expiry_date?: string
  issue_place_ar?: string
  issue_place_en?: string
  file_url?: string
  status: DocumentStatus
  reminder_sent: boolean
  notes?: string
  created_at: string
  updated_at: string
}

export interface Shift {
  id: string
  company_id: string
  name_ar: string
  name_en: string
  start_time: string
  end_time: string
  break_duration: number
  grace_period_minutes: number
  overtime_threshold: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface AttendanceRecord {
  id: string
  employee_id: string
  date: string
  check_in?: string
  check_out?: string
  status: string
  late_minutes: number
  early_leave_minutes: number
  overtime_minutes: number
  source?: string
  device_id?: string
  notes?: string
  created_at: string
  updated_at: string
}

export interface LeaveType {
  id: string
  company_id?: string
  name_ar: string
  name_en: string
  code: string
  default_days: number
  is_paid: boolean
  requires_attachment: boolean
  gender_specific?: Gender
  max_consecutive_days?: number
  is_system_type: boolean
  created_at: string
}

export interface LeaveBalance {
  id: string
  employee_id: string
  leave_type_id: string
  year: number
  entitled_days: number
  used_days: number
  carried_over: number
  remaining: number
  created_at: string
  updated_at: string
}

export interface LeaveRequest {
  id: string
  employee_id: string
  leave_type_id: string
  start_date: string
  end_date: string
  days_count: number
  reason?: string
  attachment_url?: string
  status: LeaveStatus
  approved_by?: string
  approved_at?: string
  rejection_reason?: string
  created_at: string
  updated_at: string
}

export interface PayrollPeriod {
  id: string
  company_id: string
  month: number
  year: number
  status: PayrollStatus
  processed_at?: string
  approved_at?: string
  approved_by?: string
  created_at: string
  updated_at: string
}

export interface PayrollRecord {
  id: string
  payroll_period_id: string
  employee_id: string
  basic_salary: number
  housing_allowance: number
  transportation_allowance: number
  other_allowances: number
  overtime_amount: number
  deductions: Json
  gosi_employee_share: number
  gosi_company_share: number
  total_earnings: number
  total_deductions: number
  net_salary: number
  wps_status?: string
  wps_file_reference?: string
  created_at: string
  updated_at: string
}

export interface Loan {
  id: string
  employee_id: string
  type: LoanType
  amount: number
  remaining_amount: number
  monthly_deduction: number
  start_date: string
  status: LoanStatus
  reason?: string
  approved_by?: string
  approved_at?: string
  created_at: string
  updated_at: string
}

export interface JobRequisition {
  id: string
  company_id: string
  department_id?: string
  position_id?: string
  title_ar: string
  title_en: string
  description_ar?: string
  description_en?: string
  requirements_ar?: string
  requirements_en?: string
  employment_type?: ContractType
  salary_range_min?: number
  salary_range_max?: number
  vacancies: number
  status: RequisitionStatus
  requested_by?: string
  approved_by?: string
  deadline?: string
  created_at: string
  updated_at: string
}

export interface JobApplication {
  id: string
  requisition_id: string
  first_name: string
  last_name: string
  email: string
  phone?: string
  resume_url?: string
  cover_letter?: string
  status: ApplicationStatus
  source?: string
  rating?: number
  notes?: string
  created_at: string
  updated_at: string
}

export interface Interview {
  id: string
  application_id: string
  interviewer_id?: string
  scheduled_at: string
  type: string
  location?: string
  status: InterviewStatus
  feedback?: string
  rating?: number
  recommendation?: string
  created_at: string
  updated_at: string
}

export interface JobOffer {
  id: string
  application_id: string
  offered_salary: number
  start_date: string
  benefits?: Json
  status: OfferStatus
  sent_at?: string
  responded_at?: string
  expiry_date?: string
  created_at: string
  updated_at: string
}

export interface PerformancePeriod {
  id: string
  company_id: string
  name_ar: string
  name_en: string
  start_date: string
  end_date: string
  status: string
  created_at: string
  updated_at: string
}

export interface KPI {
  id: string
  company_id: string
  name_ar: string
  name_en: string
  description_ar?: string
  description_en?: string
  measurement_type: string
  target_value?: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface PerformanceReview {
  id: string
  employee_id: string
  period_id: string
  reviewer_id?: string
  self_rating?: number
  manager_rating?: number
  final_rating?: number
  strengths?: string
  improvements?: string
  goals?: string
  status: ReviewStatus
  created_at: string
  updated_at: string
}

export interface ViolationType {
  id: string
  company_id?: string
  name_ar: string
  name_en: string
  code?: string
  category?: string
  first_penalty: string
  second_penalty: string
  third_penalty: string
  fourth_penalty: string
  is_system_type: boolean
  created_at: string
}

export interface EmployeeViolation {
  id: string
  employee_id: string
  violation_type_id: string
  occurrence_number: number
  date: string
  description?: string
  penalty_applied: string
  penalty_amount?: number
  issued_by?: string
  acknowledged_at?: string
  notes?: string
  created_at: string
  updated_at: string
}

export interface TrainingCourse {
  id: string
  company_id: string
  name_ar: string
  name_en: string
  description_ar?: string
  description_en?: string
  provider?: string
  duration_hours: number
  cost?: number
  category?: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface TrainingRecord {
  id: string
  employee_id: string
  course_id: string
  completion_date?: string
  score?: number
  certificate_url?: string
  feedback?: string
  created_at: string
  updated_at: string
}

export interface AuditLog {
  id: string
  company_id: string
  user_id?: string
  action: string
  entity_type: string
  entity_id: string
  old_values?: Json
  new_values?: Json
  ip_address?: string
  user_agent?: string
  created_at: string
}

// Extended types with relations
export interface EmployeeWithRelations extends Employee {
  department?: Department
  position?: Position
  manager?: Employee
  salary_structure?: SalaryStructure
  documents?: EmployeeDocument[]
}

export interface DepartmentWithRelations extends Department {
  parent?: Department
  manager?: Employee
  children?: Department[]
  employees_count?: number
}

export interface LeaveRequestWithRelations extends LeaveRequest {
  employee?: Employee
  leave_type?: LeaveType
  approver?: UserProfile
}

export interface PayrollRecordWithRelations extends PayrollRecord {
  employee?: Employee
  payroll_period?: PayrollPeriod
}
