"use client"

import { useTranslations } from "next-intl"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from "recharts"
import { Clock } from "lucide-react"

const data = [
  { day: "الأحد", dayEn: "Sun", present: 245, absent: 8, late: 3 },
  { day: "الإثنين", dayEn: "Mon", present: 250, absent: 4, late: 2 },
  { day: "الثلاثاء", dayEn: "Tue", present: 248, absent: 5, late: 3 },
  { day: "الأربعاء", dayEn: "Wed", present: 252, absent: 3, late: 1 },
  { day: "الخميس", dayEn: "Thu", present: 240, absent: 10, late: 6 },
]

export function AttendanceChart() {
  const t = useTranslations("dashboard")
  const locale = typeof window !== 'undefined' ? document.documentElement.lang : 'ar'
  const isArabic = locale === 'ar'

  const chartData = data.map(item => ({
    ...item,
    name: isArabic ? item.day : item.dayEn
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          {t("attendanceChart.title")}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis type="number" className="text-xs" />
              <YAxis 
                dataKey="name" 
                type="category" 
                width={80}
                className="text-xs"
                tick={{ fill: 'hsl(var(--foreground))' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                  direction: isArabic ? 'rtl' : 'ltr'
                }}
                labelStyle={{ color: 'hsl(var(--foreground))' }}
              />
              <Legend 
                formatter={(value) => {
                  const labels: Record<string, { ar: string, en: string }> = {
                    present: { ar: "حاضر", en: "Present" },
                    absent: { ar: "غائب", en: "Absent" },
                    late: { ar: "متأخر", en: "Late" }
                  }
                  return isArabic ? labels[value]?.ar : labels[value]?.en
                }}
              />
              <Bar 
                dataKey="present" 
                fill="hsl(var(--success))" 
                name="present"
                radius={[0, 4, 4, 0]}
              />
              <Bar 
                dataKey="absent" 
                fill="hsl(var(--destructive))" 
                name="absent"
                radius={[0, 4, 4, 0]}
              />
              <Bar 
                dataKey="late" 
                fill="hsl(var(--warning))" 
                name="late"
                radius={[0, 4, 4, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
