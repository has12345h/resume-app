"use client"

import { useTranslations } from "next-intl"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, FileWarning, CreditCard, Passport } from "lucide-react"
import { cn } from "@/lib/utils"

const alerts = [
  {
    id: 1,
    employee: "محمد أحمد",
    employeeEn: "Mohammed Ahmed",
    document: "إقامة",
    documentEn: "Residency",
    daysLeft: 7,
    icon: CreditCard,
    urgency: "critical"
  },
  {
    id: 2,
    employee: "علي خالد",
    employeeEn: "Ali Khaled",
    document: "جواز سفر",
    documentEn: "Passport",
    daysLeft: 15,
    icon: Passport,
    urgency: "warning"
  },
  {
    id: 3,
    employee: "فاطمة سعد",
    employeeEn: "Fatima Saad",
    document: "رخصة قيادة",
    documentEn: "Driving License",
    daysLeft: 25,
    icon: CreditCard,
    urgency: "info"
  }
]

export function DocumentAlerts() {
  const t = useTranslations("dashboard")
  const locale = typeof window !== 'undefined' ? document.documentElement.lang : 'ar'
  const isArabic = locale === 'ar'

  return (
    <Card className="border-warning/50">
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2 text-warning">
          <AlertTriangle className="h-4 w-4" />
          {t("documentAlerts.title")}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className="flex items-center gap-3 p-2 rounded-lg bg-muted/50"
            >
              <alert.icon className={cn(
                "h-4 w-4",
                alert.urgency === "critical" && "text-destructive",
                alert.urgency === "warning" && "text-warning",
                alert.urgency === "info" && "text-muted-foreground"
              )} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {isArabic ? alert.employee : alert.employeeEn}
                </p>
                <p className="text-xs text-muted-foreground">
                  {isArabic ? alert.document : alert.documentEn}
                </p>
              </div>
              <Badge variant={
                alert.urgency === "critical" ? "destructive" : 
                alert.urgency === "warning" ? "secondary" : "outline"
              } className="text-xs">
                {alert.daysLeft} {isArabic ? "يوم" : "days"}
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
