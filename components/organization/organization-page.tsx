"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Building2, 
  Users, 
  Plus,
  ChevronDown,
  ChevronRight,
  User,
  Briefcase,
  Network
} from "lucide-react"
import { cn } from "@/lib/utils"

// Demo organizational data
const orgData = {
  company: {
    nameAr: "شركة التقنية المتقدمة",
    nameEn: "Advanced Tech Company",
    departments: [
      {
        id: "1",
        nameAr: "الإدارة العليا",
        nameEn: "Executive Management",
        managerAr: "محمد السعود",
        managerEn: "Mohammed Al-Saud",
        employeeCount: 5,
        children: []
      },
      {
        id: "2",
        nameAr: "تقنية المعلومات",
        nameEn: "Information Technology",
        managerAr: "أحمد الغامدي",
        managerEn: "Ahmed Al-Ghamdi",
        employeeCount: 45,
        children: [
          {
            id: "2-1",
            nameAr: "التطوير",
            nameEn: "Development",
            managerAr: "خالد العتيبي",
            managerEn: "Khaled Al-Otaibi",
            employeeCount: 25,
            children: []
          },
          {
            id: "2-2",
            nameAr: "البنية التحتية",
            nameEn: "Infrastructure",
            managerAr: "سعد المالكي",
            managerEn: "Saad Al-Malki",
            employeeCount: 12,
            children: []
          },
          {
            id: "2-3",
            nameAr: "الدعم الفني",
            nameEn: "Technical Support",
            managerAr: "فهد الشمري",
            managerEn: "Fahd Al-Shammari",
            employeeCount: 8,
            children: []
          }
        ]
      },
      {
        id: "3",
        nameAr: "الموارد البشرية",
        nameEn: "Human Resources",
        managerAr: "سارة العتيبي",
        managerEn: "Sara Al-Otaibi",
        employeeCount: 25,
        children: [
          {
            id: "3-1",
            nameAr: "التوظيف",
            nameEn: "Recruitment",
            managerAr: "نورة القحطاني",
            managerEn: "Noura Al-Qahtani",
            employeeCount: 8,
            children: []
          },
          {
            id: "3-2",
            nameAr: "شؤون الموظفين",
            nameEn: "Employee Affairs",
            managerAr: "عبير الحربي",
            managerEn: "Abeer Al-Harbi",
            employeeCount: 10,
            children: []
          },
          {
            id: "3-3",
            nameAr: "التدريب والتطوير",
            nameEn: "Training & Development",
            managerAr: "ريم الدوسري",
            managerEn: "Reem Al-Dosari",
            employeeCount: 7,
            children: []
          }
        ]
      },
      {
        id: "4",
        nameAr: "المالية",
        nameEn: "Finance",
        managerAr: "عبدالله الراشد",
        managerEn: "Abdullah Al-Rashid",
        employeeCount: 30,
        children: [
          {
            id: "4-1",
            nameAr: "المحاسبة",
            nameEn: "Accounting",
            managerAr: "فاطمة الشهري",
            managerEn: "Fatima Al-Shahri",
            employeeCount: 15,
            children: []
          },
          {
            id: "4-2",
            nameAr: "الرواتب",
            nameEn: "Payroll",
            managerAr: "هند الزهراني",
            managerEn: "Hind Al-Zahrani",
            employeeCount: 8,
            children: []
          }
        ]
      },
      {
        id: "5",
        nameAr: "المبيعات",
        nameEn: "Sales",
        managerAr: "محمد أحمد",
        managerEn: "Mohammed Ahmed",
        employeeCount: 55,
        children: []
      },
      {
        id: "6",
        nameAr: "التسويق",
        nameEn: "Marketing",
        managerAr: "سلمان الفيصل",
        managerEn: "Salman Al-Faisal",
        employeeCount: 35,
        children: []
      },
      {
        id: "7",
        nameAr: "العمليات",
        nameEn: "Operations",
        managerAr: "ياسر النعيمي",
        managerEn: "Yasser Al-Nuaimi",
        employeeCount: 66,
        children: []
      }
    ]
  }
}

interface Department {
  id: string
  nameAr: string
  nameEn: string
  managerAr: string
  managerEn: string
  employeeCount: number
  children: Department[]
}

function DepartmentNode({ department, level = 0, isArabic }: { department: Department; level?: number; isArabic: boolean }) {
  const [isExpanded, setIsExpanded] = useState(true)
  const hasChildren = department.children.length > 0

  return (
    <div className="relative">
      <div 
        className={cn(
          "flex items-center gap-3 p-4 rounded-lg border bg-card hover:shadow-md transition-shadow cursor-pointer",
          level > 0 && "ms-8"
        )}
        onClick={() => hasChildren && setIsExpanded(!isExpanded)}
      >
        {hasChildren ? (
          <Button variant="ghost" size="icon" className="h-6 w-6 shrink-0">
            {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          </Button>
        ) : (
          <div className="w-6 shrink-0" />
        )}
        
        <div className="p-2 rounded-lg bg-primary/10">
          <Building2 className="h-5 w-5 text-primary" />
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-foreground">
            {isArabic ? department.nameAr : department.nameEn}
          </h3>
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            <User className="h-3 w-3" />
            {isArabic ? department.managerAr : department.managerEn}
          </p>
        </div>
        
        <Badge variant="secondary">
          <Users className="h-3 w-3 me-1" />
          {department.employeeCount}
        </Badge>
      </div>
      
      {hasChildren && isExpanded && (
        <div className="mt-2 space-y-2 relative">
          <div className="absolute top-0 bottom-0 start-4 w-px bg-border" />
          {department.children.map((child) => (
            <DepartmentNode key={child.id} department={child} level={level + 1} isArabic={isArabic} />
          ))}
        </div>
      )}
    </div>
  )
}

export function OrganizationPage() {
  const t = useTranslations("organization")
  
  const locale = typeof window !== 'undefined' ? document.documentElement.lang : 'ar'
  const isArabic = locale === 'ar'

  const totalEmployees = orgData.company.departments.reduce((acc, dept) => acc + dept.employeeCount, 0)
  const totalDepartments = orgData.company.departments.reduce((acc, dept) => {
    return acc + 1 + dept.children.length
  }, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{t("title")}</h1>
          <p className="text-muted-foreground mt-1">{t("subtitle")}</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          {t("addDepartment")}
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-primary">
              <Building2 className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{t("stats.departments")}</p>
              <p className="text-2xl font-bold">{totalDepartments}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-success">
              <Users className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{t("stats.employees")}</p>
              <p className="text-2xl font-bold">{totalEmployees}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-accent">
              <Briefcase className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{t("stats.positions")}</p>
              <p className="text-2xl font-bold">48</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Organization Chart */}
      <Tabs defaultValue="tree" className="w-full">
        <TabsList>
          <TabsTrigger value="tree" className="gap-2">
            <Network className="h-4 w-4" />
            {t("views.tree")}
          </TabsTrigger>
          <TabsTrigger value="list" className="gap-2">
            <Building2 className="h-4 w-4" />
            {t("views.list")}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="tree" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                {isArabic ? orgData.company.nameAr : orgData.company.nameEn}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {orgData.company.departments.map((department) => (
                  <DepartmentNode 
                    key={department.id} 
                    department={department} 
                    isArabic={isArabic}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="list" className="mt-4">
          <Card>
            <CardContent className="p-0">
              <div className="divide-y">
                {orgData.company.departments.map((department) => (
                  <div key={department.id} className="p-4 hover:bg-muted/50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <Building2 className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-medium">
                            {isArabic ? department.nameAr : department.nameEn}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {isArabic ? department.managerAr : department.managerEn}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-center">
                          <p className="text-lg font-bold">{department.employeeCount}</p>
                          <p className="text-xs text-muted-foreground">{t("employees")}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-lg font-bold">{department.children.length}</p>
                          <p className="text-xs text-muted-foreground">{t("subDepartments")}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
