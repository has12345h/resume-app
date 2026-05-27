"use client"

import { useTranslations } from "next-intl"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { 
  User, 
  Briefcase, 
  CreditCard, 
  FileText, 
  Calendar,
  Phone,
  Mail,
  Building2,
  Edit,
  Download,
  Clock
} from "lucide-react"

interface Employee {
  id: string
  employeeNumber: string
  firstNameAr: string
  lastNameAr: string
  firstNameEn: string
  lastNameEn: string
  email: string
  phone: string
  departmentAr: string
  departmentEn: string
  positionAr: string
  positionEn: string
  status: string
  isSaudi: boolean
  hireDate: string
  avatar: string | null
}

interface EmployeeDetailsDialogProps {
  employee: Employee | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function EmployeeDetailsDialog({ employee, open, onOpenChange }: EmployeeDetailsDialogProps) {
  const t = useTranslations("employees.details")
  
  const locale = typeof window !== 'undefined' ? document.documentElement.lang : 'ar'
  const isArabic = locale === 'ar'

  if (!employee) return null

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`
  }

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

  const fullName = isArabic 
    ? `${employee.firstNameAr} ${employee.lastNameAr}`
    : `${employee.firstNameEn} ${employee.lastNameEn}`

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh]">
        <DialogHeader>
          <div className="flex items-start gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={employee.avatar || undefined} />
              <AvatarFallback className="bg-primary/10 text-primary text-xl">
                {getInitials(
                  isArabic ? employee.firstNameAr : employee.firstNameEn,
                  isArabic ? employee.lastNameAr : employee.lastNameEn
                )}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <DialogTitle className="text-xl">{fullName}</DialogTitle>
              <p className="text-muted-foreground mt-1">
                {isArabic ? employee.positionAr : employee.positionEn} • {employee.employeeNumber}
              </p>
              <div className="flex items-center gap-2 mt-2">
                {getStatusBadge(employee.status)}
                <Badge variant={employee.isSaudi ? "default" : "outline"}>
                  {employee.isSaudi 
                    ? (isArabic ? "سعودي" : "Saudi")
                    : (isArabic ? "غير سعودي" : "Non-Saudi")
                  }
                </Badge>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Edit className="h-4 w-4 me-2" />
                {t("edit")}
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 me-2" />
                {t("export")}
              </Button>
            </div>
          </div>
        </DialogHeader>

        <Tabs defaultValue="info" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="info" className="gap-2">
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">{t("tabs.info")}</span>
            </TabsTrigger>
            <TabsTrigger value="employment" className="gap-2">
              <Briefcase className="h-4 w-4" />
              <span className="hidden sm:inline">{t("tabs.employment")}</span>
            </TabsTrigger>
            <TabsTrigger value="salary" className="gap-2">
              <CreditCard className="h-4 w-4" />
              <span className="hidden sm:inline">{t("tabs.salary")}</span>
            </TabsTrigger>
            <TabsTrigger value="documents" className="gap-2">
              <FileText className="h-4 w-4" />
              <span className="hidden sm:inline">{t("tabs.documents")}</span>
            </TabsTrigger>
          </TabsList>

          <ScrollArea className="h-[400px] mt-4">
            {/* Info Tab */}
            <TabsContent value="info" className="mt-0 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      {t("email")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground" dir="ltr">{employee.email}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      {t("phone")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground" dir="ltr">{employee.phone}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                      <Building2 className="h-4 w-4" />
                      {t("department")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground">
                      {isArabic ? employee.departmentAr : employee.departmentEn}
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      {t("hireDate")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground">{employee.hireDate}</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Employment Tab */}
            <TabsContent value="employment" className="mt-0 space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">{t("contractDetails")}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">{t("contractType")}</p>
                      <p className="font-medium">{isArabic ? "دائم" : "Permanent"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{t("contractStart")}</p>
                      <p className="font-medium">{employee.hireDate}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{t("probationEnd")}</p>
                      <p className="font-medium">2022-04-15</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{t("yearsOfService")}</p>
                      <p className="font-medium">3 {isArabic ? "سنوات" : "years"}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">{t("leaveBalance")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-4 rounded-lg bg-muted">
                      <p className="text-2xl font-bold text-primary">21</p>
                      <p className="text-sm text-muted-foreground">{t("annualLeave")}</p>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-muted">
                      <p className="text-2xl font-bold text-success">5</p>
                      <p className="text-sm text-muted-foreground">{t("sickLeave")}</p>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-muted">
                      <p className="text-2xl font-bold text-warning">7</p>
                      <p className="text-sm text-muted-foreground">{t("usedLeave")}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Salary Tab */}
            <TabsContent value="salary" className="mt-0 space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">{t("salaryBreakdown")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-muted-foreground">{t("basicSalary")}</span>
                      <span className="font-medium">8,000 SAR</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-muted-foreground">{t("housingAllowance")}</span>
                      <span className="font-medium">2,000 SAR</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-muted-foreground">{t("transportAllowance")}</span>
                      <span className="font-medium">500 SAR</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-muted-foreground">{t("otherAllowances")}</span>
                      <span className="font-medium">500 SAR</span>
                    </div>
                    <div className="flex justify-between py-2 border-b text-destructive">
                      <span>{t("gosiDeduction")}</span>
                      <span className="font-medium">- 975 SAR</span>
                    </div>
                    <div className="flex justify-between py-2 text-lg font-bold">
                      <span>{t("netSalary")}</span>
                      <span className="text-success">10,025 SAR</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Documents Tab */}
            <TabsContent value="documents" className="mt-0 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { name: isArabic ? "الهوية الوطنية" : "National ID", status: "valid", expiry: "2028-05-15" },
                  { name: isArabic ? "جواز السفر" : "Passport", status: "valid", expiry: "2027-03-20" },
                  { name: isArabic ? "عقد العمل" : "Employment Contract", status: "valid", expiry: null },
                  { name: isArabic ? "رخصة القيادة" : "Driving License", status: "expiring", expiry: "2025-06-10" },
                ].map((doc, index) => (
                  <Card key={index}>
                    <CardContent className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-muted">
                          <FileText className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="font-medium">{doc.name}</p>
                          {doc.expiry && (
                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {doc.expiry}
                            </p>
                          )}
                        </div>
                      </div>
                      <Badge variant={doc.status === "valid" ? "default" : "destructive"}>
                        {doc.status === "valid" 
                          ? (isArabic ? "ساري" : "Valid")
                          : (isArabic ? "قارب الانتهاء" : "Expiring")
                        }
                      </Badge>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </ScrollArea>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
