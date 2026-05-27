"use client"

import { useTranslations } from "next-intl"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Users, 
  UserCheck, 
  UserX, 
  Clock, 
  CalendarDays, 
  DollarSign,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  FileText,
  Briefcase,
  Award
} from "lucide-react"
import { StatsCard } from "./stats-card"
import { RecentActivities } from "./recent-activities"
import { UpcomingEvents } from "./upcoming-events"
import { AttendanceChart } from "./attendance-chart"
import { DepartmentDistribution } from "./department-distribution"
import { DocumentAlerts } from "./document-alerts"

export function DashboardOverview() {
  const t = useTranslations("dashboard")

  const stats = [
    {
      title: t("stats.totalEmployees"),
      value: "256",
      change: "+12",
      changeType: "increase" as const,
      icon: Users,
      color: "bg-primary"
    },
    {
      title: t("stats.activeEmployees"),
      value: "248",
      change: "+8",
      changeType: "increase" as const,
      icon: UserCheck,
      color: "bg-success"
    },
    {
      title: t("stats.onLeave"),
      value: "8",
      change: "-2",
      changeType: "decrease" as const,
      icon: CalendarDays,
      color: "bg-warning"
    },
    {
      title: t("stats.pendingRequests"),
      value: "15",
      change: "+5",
      changeType: "increase" as const,
      icon: Clock,
      color: "bg-secondary"
    },
    {
      title: t("stats.monthlyPayroll"),
      value: "1,250,000",
      change: "+3.2%",
      changeType: "increase" as const,
      icon: DollarSign,
      color: "bg-accent",
      suffix: " SAR"
    },
    {
      title: t("stats.openPositions"),
      value: "12",
      change: "+4",
      changeType: "increase" as const,
      icon: Briefcase,
      color: "bg-primary"
    },
    {
      title: t("stats.saudiPercentage"),
      value: "42%",
      change: "+2%",
      changeType: "increase" as const,
      icon: Award,
      color: "bg-success"
    },
    {
      title: t("stats.expiringDocuments"),
      value: "7",
      change: "+3",
      changeType: "warning" as const,
      icon: AlertTriangle,
      color: "bg-destructive"
    }
  ]

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">{t("title")}</h1>
        <p className="text-muted-foreground mt-1">{t("subtitle")}</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AttendanceChart />
        <DepartmentDistribution />
      </div>

      {/* Activity and Events Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentActivities />
        </div>
        <div className="space-y-6">
          <UpcomingEvents />
          <DocumentAlerts />
        </div>
      </div>
    </div>
  )
}
