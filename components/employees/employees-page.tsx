"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  Search, 
  Plus, 
  Filter, 
  Download,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  UserCheck,
  UserX,
  Users,
  Building2
} from "lucide-react"
import { AddEmployeeDialog } from "./add-employee-dialog"
import { EmployeeDetailsDialog } from "./employee-details-dialog"

// Demo data
const employees = [
  {
    id: "1",
    employeeNumber: "EMP001",
    firstNameAr: "أحمد",
    lastNameAr: "الغامدي",
    firstNameEn: "Ahmed",
    lastNameEn: "Al-Ghamdi",
    email: "ahmed@company.com",
    phone: "+966 50 123 4567",
    departmentAr: "تقنية المعلومات",
    departmentEn: "IT",
    positionAr: "مطور برمجيات",
    positionEn: "Software Developer",
    status: "active",
    isSaudi: true,
    hireDate: "2022-01-15",
    avatar: null
  },
  {
    id: "2",
    employeeNumber: "EMP002",
    firstNameAr: "سارة",
    lastNameAr: "العتيبي",
    firstNameEn: "Sara",
    lastNameEn: "Al-Otaibi",
    email: "sara@company.com",
    phone: "+966 55 987 6543",
    departmentAr: "الموارد البشرية",
    departmentEn: "Human Resources",
    positionAr: "مديرة موارد بشرية",
    positionEn: "HR Manager",
    status: "active",
    isSaudi: true,
    hireDate: "2021-06-01",
    avatar: null
  },
  {
    id: "3",
    employeeNumber: "EMP003",
    firstNameAr: "محمد",
    lastNameAr: "أحمد",
    firstNameEn: "Mohammed",
    lastNameEn: "Ahmed",
    email: "mohammed@company.com",
    phone: "+966 54 456 7890",
    departmentAr: "المبيعات",
    departmentEn: "Sales",
    positionAr: "مدير مبيعات",
    positionEn: "Sales Manager",
    status: "on_leave",
    isSaudi: false,
    hireDate: "2020-03-20",
    avatar: null
  },
  {
    id: "4",
    employeeNumber: "EMP004",
    firstNameAr: "فاطمة",
    lastNameAr: "الشهري",
    firstNameEn: "Fatima",
    lastNameEn: "Al-Shahri",
    email: "fatima@company.com",
    phone: "+966 56 321 0987",
    departmentAr: "المحاسبة",
    departmentEn: "Accounting",
    positionAr: "محاسبة",
    positionEn: "Accountant",
    status: "active",
    isSaudi: true,
    hireDate: "2023-02-10",
    avatar: null
  },
  {
    id: "5",
    employeeNumber: "EMP005",
    firstNameAr: "خالد",
    lastNameAr: "المالكي",
    firstNameEn: "Khaled",
    lastNameEn: "Al-Malki",
    email: "khaled@company.com",
    phone: "+966 59 654 3210",
    departmentAr: "التسويق",
    departmentEn: "Marketing",
    positionAr: "مدير تسويق",
    positionEn: "Marketing Manager",
    status: "suspended",
    isSaudi: true,
    hireDate: "2019-11-05",
    avatar: null
  }
]

export function EmployeesPage() {
  const t = useTranslations("employees")
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [departmentFilter, setDepartmentFilter] = useState("all")
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState<typeof employees[0] | null>(null)
  
  const locale = typeof window !== 'undefined' ? document.documentElement.lang : 'ar'
  const isArabic = locale === 'ar'

  const filteredEmployees = employees.filter(emp => {
    const matchesSearch = 
      emp.firstNameAr.includes(searchQuery) ||
      emp.lastNameAr.includes(searchQuery) ||
      emp.firstNameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.lastNameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.employeeNumber.includes(searchQuery) ||
      emp.email.includes(searchQuery)
    
    const matchesStatus = statusFilter === "all" || emp.status === statusFilter
    const matchesDepartment = departmentFilter === "all" || emp.departmentEn === departmentFilter
    
    return matchesSearch && matchesStatus && matchesDepartment
  })

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { label: string, labelEn: string, variant: "default" | "secondary" | "destructive" | "outline" }> = {
      active: { label: "نشط", labelEn: "Active", variant: "default" },
      on_leave: { label: "في إجازة", labelEn: "On Leave", variant: "secondary" },
      suspended: { label: "موقوف", labelEn: "Suspended", variant: "destructive" },
      terminated: { label: "منتهي", labelEn: "Terminated", variant: "outline" }
    }
    const config = statusConfig[status] || statusConfig.active
    return (
      <Badge variant={config.variant}>
        {isArabic ? config.label : config.labelEn}
      </Badge>
    )
  }

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{t("title")}</h1>
          <p className="text-muted-foreground mt-1">{t("subtitle")}</p>
        </div>
        <Button onClick={() => setShowAddDialog(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          {t("addEmployee")}
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-primary">
              <Users className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{t("stats.total")}</p>
              <p className="text-2xl font-bold">{employees.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-success">
              <UserCheck className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{t("stats.active")}</p>
              <p className="text-2xl font-bold">{employees.filter(e => e.status === "active").length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-warning">
              <UserX className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{t("stats.onLeave")}</p>
              <p className="text-2xl font-bold">{employees.filter(e => e.status === "on_leave").length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-accent">
              <Building2 className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{t("stats.saudiPercentage")}</p>
              <p className="text-2xl font-bold">{Math.round((employees.filter(e => e.isSaudi).length / employees.length) * 100)}%</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder={t("searchPlaceholder")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="ps-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder={t("filters.status")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("filters.allStatuses")}</SelectItem>
                <SelectItem value="active">{t("filters.active")}</SelectItem>
                <SelectItem value="on_leave">{t("filters.onLeave")}</SelectItem>
                <SelectItem value="suspended">{t("filters.suspended")}</SelectItem>
              </SelectContent>
            </Select>
            <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder={t("filters.department")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("filters.allDepartments")}</SelectItem>
                <SelectItem value="IT">{isArabic ? "تقنية المعلومات" : "IT"}</SelectItem>
                <SelectItem value="Human Resources">{isArabic ? "الموارد البشرية" : "Human Resources"}</SelectItem>
                <SelectItem value="Sales">{isArabic ? "المبيعات" : "Sales"}</SelectItem>
                <SelectItem value="Accounting">{isArabic ? "المحاسبة" : "Accounting"}</SelectItem>
                <SelectItem value="Marketing">{isArabic ? "التسويق" : "Marketing"}</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              {t("export")}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Employees Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px]">#</TableHead>
                <TableHead>{t("table.employee")}</TableHead>
                <TableHead>{t("table.employeeNumber")}</TableHead>
                <TableHead>{t("table.department")}</TableHead>
                <TableHead>{t("table.position")}</TableHead>
                <TableHead>{t("table.status")}</TableHead>
                <TableHead>{t("table.nationality")}</TableHead>
                <TableHead className="w-[80px]">{t("table.actions")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEmployees.map((employee, index) => (
                <TableRow key={employee.id}>
                  <TableCell className="font-medium">{index + 1}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={employee.avatar || undefined} />
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {getInitials(
                            isArabic ? employee.firstNameAr : employee.firstNameEn,
                            isArabic ? employee.lastNameAr : employee.lastNameEn
                          )}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">
                          {isArabic 
                            ? `${employee.firstNameAr} ${employee.lastNameAr}`
                            : `${employee.firstNameEn} ${employee.lastNameEn}`
                          }
                        </p>
                        <p className="text-sm text-muted-foreground">{employee.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{employee.employeeNumber}</TableCell>
                  <TableCell>{isArabic ? employee.departmentAr : employee.departmentEn}</TableCell>
                  <TableCell>{isArabic ? employee.positionAr : employee.positionEn}</TableCell>
                  <TableCell>{getStatusBadge(employee.status)}</TableCell>
                  <TableCell>
                    <Badge variant={employee.isSaudi ? "default" : "outline"}>
                      {employee.isSaudi 
                        ? (isArabic ? "سعودي" : "Saudi")
                        : (isArabic ? "غير سعودي" : "Non-Saudi")
                      }
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>{t("actions.title")}</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => setSelectedEmployee(employee)}>
                          <Eye className="h-4 w-4 me-2" />
                          {t("actions.view")}
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="h-4 w-4 me-2" />
                          {t("actions.edit")}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="h-4 w-4 me-2" />
                          {t("actions.delete")}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Dialogs */}
      <AddEmployeeDialog 
        open={showAddDialog} 
        onOpenChange={setShowAddDialog} 
      />
      
      <EmployeeDetailsDialog
        employee={selectedEmployee}
        open={!!selectedEmployee}
        onOpenChange={(open) => !open && setSelectedEmployee(null)}
      />
    </div>
  )
}
