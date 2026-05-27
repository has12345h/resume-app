"use client"

import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { LucideIcon, TrendingUp, TrendingDown, AlertTriangle } from "lucide-react"

interface StatsCardProps {
  title: string
  value: string
  change: string
  changeType: "increase" | "decrease" | "warning"
  icon: LucideIcon
  color: string
  suffix?: string
}

export function StatsCard({ 
  title, 
  value, 
  change, 
  changeType, 
  icon: Icon,
  color,
  suffix = ""
}: StatsCardProps) {
  return (
    <Card className="relative overflow-hidden hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold text-foreground">
              {value}{suffix}
            </p>
            <div className={cn(
              "flex items-center gap-1 text-sm font-medium",
              changeType === "increase" && "text-success",
              changeType === "decrease" && "text-destructive",
              changeType === "warning" && "text-warning"
            )}>
              {changeType === "increase" && <TrendingUp className="h-4 w-4" />}
              {changeType === "decrease" && <TrendingDown className="h-4 w-4" />}
              {changeType === "warning" && <AlertTriangle className="h-4 w-4" />}
              <span>{change}</span>
            </div>
          </div>
          <div className={cn(
            "p-3 rounded-xl",
            color
          )}>
            <Icon className="h-6 w-6 text-white" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
