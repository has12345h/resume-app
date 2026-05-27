"use client"

import { useTranslations } from "next-intl"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CalendarDays, Gift, Plane, GraduationCap } from "lucide-react"
import { cn } from "@/lib/utils"

const events = [
  {
    id: 1,
    title: "نهاية فترة التجربة - محمد",
    titleEn: "Probation End - Mohammed",
    date: "15 مايو 2025",
    dateEn: "May 15, 2025",
    type: "probation",
    icon: CalendarDays,
    color: "text-primary"
  },
  {
    id: 2,
    title: "عيد ميلاد - سارة",
    titleEn: "Birthday - Sara",
    date: "18 مايو 2025",
    dateEn: "May 18, 2025",
    type: "birthday",
    icon: Gift,
    color: "text-accent"
  },
  {
    id: 3,
    title: "عودة من إجازة - خالد",
    titleEn: "Return from Leave - Khaled",
    date: "20 مايو 2025",
    dateEn: "May 20, 2025",
    type: "return",
    icon: Plane,
    color: "text-success"
  },
  {
    id: 4,
    title: "دورة تدريبية - فريق المبيعات",
    titleEn: "Training Course - Sales Team",
    date: "22 مايو 2025",
    dateEn: "May 22, 2025",
    type: "training",
    icon: GraduationCap,
    color: "text-secondary"
  }
]

export function UpcomingEvents() {
  const t = useTranslations("dashboard")
  const locale = typeof window !== 'undefined' ? document.documentElement.lang : 'ar'
  const isArabic = locale === 'ar'

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <CalendarDays className="h-4 w-4" />
          {t("upcomingEvents.title")}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {events.map((event) => (
            <div
              key={event.id}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors"
            >
              <event.icon className={cn("h-4 w-4", event.color)} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {isArabic ? event.title : event.titleEn}
                </p>
                <p className="text-xs text-muted-foreground">
                  {isArabic ? event.date : event.dateEn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
