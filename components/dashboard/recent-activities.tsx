"use client"

import { useTranslations } from "next-intl"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { 
  UserPlus, 
  UserMinus, 
  FileText, 
  Clock, 
  DollarSign,
  CalendarCheck,
  AlertCircle
} from "lucide-react"
import { cn } from "@/lib/utils"

const activities = [
  {
    id: 1,
    type: "new_employee",
    user: "أحمد محمد الغامدي",
    userEn: "Ahmed Mohammed Al-Ghamdi",
    action: "تم تعيين موظف جديد",
    actionEn: "New employee hired",
    department: "تقنية المعلومات",
    departmentEn: "IT Department",
    time: "منذ 5 دقائق",
    timeEn: "5 minutes ago",
    icon: UserPlus,
    color: "text-success bg-success/10"
  },
  {
    id: 2,
    type: "leave_request",
    user: "سارة عبدالله العتيبي",
    userEn: "Sara Abdullah Al-Otaibi",
    action: "طلب إجازة سنوية",
    actionEn: "Annual leave request",
    department: "الموارد البشرية",
    departmentEn: "Human Resources",
    time: "منذ 15 دقيقة",
    timeEn: "15 minutes ago",
    icon: CalendarCheck,
    color: "text-primary bg-primary/10"
  },
  {
    id: 3,
    type: "payroll",
    user: "النظام",
    userEn: "System",
    action: "تم إنشاء مسير رواتب شهر مايو",
    actionEn: "May payroll generated",
    department: "المحاسبة",
    departmentEn: "Accounting",
    time: "منذ 30 دقيقة",
    timeEn: "30 minutes ago",
    icon: DollarSign,
    color: "text-accent bg-accent/10"
  },
  {
    id: 4,
    type: "document_expiry",
    user: "تنبيه النظام",
    userEn: "System Alert",
    action: "3 إقامات ستنتهي خلال 30 يوم",
    actionEn: "3 residencies expiring in 30 days",
    department: "شؤون الموظفين",
    departmentEn: "Employee Affairs",
    time: "منذ ساعة",
    timeEn: "1 hour ago",
    icon: AlertCircle,
    color: "text-warning bg-warning/10"
  },
  {
    id: 5,
    type: "attendance",
    user: "خالد سعود المالكي",
    userEn: "Khaled Saud Al-Malki",
    action: "تأخر عن الحضور",
    actionEn: "Late attendance",
    department: "المبيعات",
    departmentEn: "Sales",
    time: "منذ ساعتين",
    timeEn: "2 hours ago",
    icon: Clock,
    color: "text-destructive bg-destructive/10"
  },
  {
    id: 6,
    type: "resignation",
    user: "فاطمة علي الشهري",
    userEn: "Fatima Ali Al-Shahri",
    action: "تقديم استقالة",
    actionEn: "Resignation submitted",
    department: "التسويق",
    departmentEn: "Marketing",
    time: "منذ 3 ساعات",
    timeEn: "3 hours ago",
    icon: UserMinus,
    color: "text-destructive bg-destructive/10"
  }
]

export function RecentActivities() {
  const t = useTranslations("dashboard")
  const locale = typeof window !== 'undefined' ? document.documentElement.lang : 'ar'
  const isArabic = locale === 'ar'

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          {t("recentActivities.title")}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px] pe-4">
          <div className="space-y-4">
            {activities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-start gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className={cn("p-2 rounded-full", activity.color)}>
                  <activity.icon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-medium text-foreground truncate">
                      {isArabic ? activity.user : activity.userEn}
                    </p>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {isArabic ? activity.time : activity.timeEn}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {isArabic ? activity.action : activity.actionEn}
                  </p>
                  <Badge variant="secondary" className="mt-2 text-xs">
                    {isArabic ? activity.department : activity.departmentEn}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
