"use client"

import { useTranslations } from "next-intl"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer,
  Legend,
  Tooltip
} from "recharts"
import { Building2 } from "lucide-react"

const data = [
  { name: "تقنية المعلومات", nameEn: "IT", value: 45, color: "hsl(var(--primary))" },
  { name: "الموارد البشرية", nameEn: "HR", value: 25, color: "hsl(var(--secondary))" },
  { name: "المبيعات", nameEn: "Sales", value: 55, color: "hsl(var(--accent))" },
  { name: "المحاسبة", nameEn: "Accounting", value: 30, color: "hsl(var(--success))" },
  { name: "التسويق", nameEn: "Marketing", value: 35, color: "hsl(var(--warning))" },
  { name: "العمليات", nameEn: "Operations", value: 66, color: "hsl(var(--muted-foreground))" },
]

export function DepartmentDistribution() {
  const t = useTranslations("dashboard")
  const locale = typeof window !== 'undefined' ? document.documentElement.lang : 'ar'
  const isArabic = locale === 'ar'

  const chartData = data.map(item => ({
    ...item,
    displayName: isArabic ? item.name : item.nameEn
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Building2 className="h-5 w-5" />
          {t("departmentDistribution.title")}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
                nameKey="displayName"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                  direction: isArabic ? 'rtl' : 'ltr'
                }}
                formatter={(value: number) => [
                  `${value} ${isArabic ? 'موظف' : 'employees'}`,
                  ''
                ]}
              />
              <Legend 
                layout="vertical"
                align={isArabic ? "right" : "left"}
                verticalAlign="middle"
                formatter={(value) => (
                  <span className="text-sm text-foreground">{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
