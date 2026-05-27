'use client'

import { useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import {
  LayoutDashboard,
  Users,
  Building2,
  CreditCard,
  Clock,
  Calendar,
  Briefcase,
  BarChart3,
  AlertTriangle,
  GraduationCap,
  FileText,
  Settings,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  User,
  Menu,
} from 'lucide-react'

interface NavItem {
  title: string
  icon: React.ElementType
  href?: string
  children?: { title: string; href: string }[]
}

export function DashboardSidebar() {
  const t = useTranslations('nav')
  const locale = useLocale()
  const pathname = usePathname()
  const isRTL = locale === 'ar'
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [openItems, setOpenItems] = useState<string[]>(['organization'])

  const ChevronIcon = isRTL ? ChevronLeft : ChevronRight

  const navItems: NavItem[] = [
    {
      title: t('dashboard'),
      icon: LayoutDashboard,
      href: `/${locale}/dashboard`,
    },
    {
      title: t('employees'),
      icon: Users,
      href: `/${locale}/dashboard/employees`,
    },
    {
      title: t('organization'),
      icon: Building2,
      children: [
        { title: t('departments'), href: `/${locale}/dashboard/organization/departments` },
        { title: t('positions'), href: `/${locale}/dashboard/organization/positions` },
        { title: t('orgChart'), href: `/${locale}/dashboard/organization/chart` },
      ],
    },
    {
      title: t('payroll'),
      icon: CreditCard,
      children: [
        { title: t('salaries'), href: `/${locale}/dashboard/payroll` },
        { title: t('payrollProcess'), href: `/${locale}/dashboard/payroll/process` },
        { title: t('loans'), href: `/${locale}/dashboard/payroll/loans` },
      ],
    },
    {
      title: t('attendance'),
      icon: Clock,
      children: [
        { title: t('attendanceRecords'), href: `/${locale}/dashboard/attendance` },
        { title: t('shifts'), href: `/${locale}/dashboard/attendance/shifts` },
        { title: t('overtime'), href: `/${locale}/dashboard/attendance/overtime` },
      ],
    },
    {
      title: t('leaves'),
      icon: Calendar,
      children: [
        { title: t('leaveRequests'), href: `/${locale}/dashboard/leaves/requests` },
        { title: t('leaveBalances'), href: `/${locale}/dashboard/leaves/balances` },
        { title: t('leaveCalendar'), href: `/${locale}/dashboard/leaves/calendar` },
      ],
    },
    {
      title: t('recruitment'),
      icon: Briefcase,
      children: [
        { title: t('jobRequisitions'), href: `/${locale}/dashboard/recruitment/jobs` },
        { title: t('applications'), href: `/${locale}/dashboard/recruitment/applications` },
        { title: t('interviews'), href: `/${locale}/dashboard/recruitment/interviews` },
        { title: t('offers'), href: `/${locale}/dashboard/recruitment/offers` },
      ],
    },
    {
      title: t('performance'),
      icon: BarChart3,
      children: [
        { title: t('reviews'), href: `/${locale}/dashboard/performance/reviews` },
        { title: t('kpis'), href: `/${locale}/dashboard/performance/kpis` },
      ],
    },
    {
      title: t('violations'),
      icon: AlertTriangle,
      href: `/${locale}/dashboard/violations`,
    },
    {
      title: t('training'),
      icon: GraduationCap,
      children: [
        { title: t('courses'), href: `/${locale}/dashboard/training/courses` },
        { title: t('trainingRecords'), href: `/${locale}/dashboard/training/records` },
      ],
    },
    {
      title: t('documents'),
      icon: FileText,
      children: [
        { title: t('documents'), href: `/${locale}/dashboard/documents` },
        { title: t('documentAlerts'), href: `/${locale}/dashboard/documents/alerts` },
      ],
    },
    {
      title: t('reports'),
      icon: BarChart3,
      href: `/${locale}/dashboard/reports`,
    },
    {
      title: t('settings'),
      icon: Settings,
      children: [
        { title: t('companySettings'), href: `/${locale}/dashboard/settings/company` },
        { title: t('payrollSettings'), href: `/${locale}/dashboard/settings/payroll` },
        { title: t('leaveSettings'), href: `/${locale}/dashboard/settings/leaves` },
        { title: t('users'), href: `/${locale}/dashboard/settings/users` },
        { title: t('roles'), href: `/${locale}/dashboard/settings/roles` },
      ],
    },
  ]

  const toggleItem = (title: string) => {
    setOpenItems((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    )
  }

  const isActive = (href: string) => pathname === href
  const isParentActive = (children?: { href: string }[]) =>
    children?.some((child) => pathname.startsWith(child.href))

  return (
    <aside
      className={cn(
        'flex h-full flex-col border-e bg-sidebar text-sidebar-foreground transition-all duration-300',
        isCollapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
        {!isCollapsed && (
          <Link href={`/${locale}/dashboard`} className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
              <Building2 className="h-4 w-4" />
            </div>
            <span className="font-bold">{isRTL ? 'موارد' : 'Mawarid'}</span>
          </Link>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-sidebar-foreground hover:bg-sidebar-accent"
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          {isCollapsed ? <Menu className="h-4 w-4" /> : <ChevronIcon className="h-4 w-4" />}
        </Button>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 px-2 py-4 dark-scrollbar">
        <nav className="space-y-1">
          {navItems.map((item) => {
            if (item.children) {
              const isOpen = openItems.includes(item.title)
              const hasActiveChild = isParentActive(item.children)

              return (
                <Collapsible
                  key={item.title}
                  open={isOpen || hasActiveChild}
                  onOpenChange={() => toggleItem(item.title)}
                >
                  <CollapsibleTrigger asChild>
                    <Button
                      variant="ghost"
                      className={cn(
                        'w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                        hasActiveChild && 'bg-sidebar-accent text-sidebar-accent-foreground',
                        isCollapsed && 'justify-center px-2'
                      )}
                    >
                      <item.icon className="h-4 w-4 shrink-0" />
                      {!isCollapsed && (
                        <>
                          <span className="flex-1 text-start">{item.title}</span>
                          <ChevronDown
                            className={cn(
                              'h-4 w-4 transition-transform',
                              isOpen && 'rotate-180'
                            )}
                          />
                        </>
                      )}
                    </Button>
                  </CollapsibleTrigger>
                  {!isCollapsed && (
                    <CollapsibleContent className="space-y-1 pt-1">
                      {item.children.map((child) => (
                        <Link key={child.href} href={child.href}>
                          <Button
                            variant="ghost"
                            className={cn(
                              'w-full justify-start gap-3 ps-9 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                              isActive(child.href) && 'bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary'
                            )}
                          >
                            {child.title}
                          </Button>
                        </Link>
                      ))}
                    </CollapsibleContent>
                  )}
                </Collapsible>
              )
            }

            return (
              <Link key={item.href} href={item.href!}>
                <Button
                  variant="ghost"
                  className={cn(
                    'w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                    isActive(item.href!) && 'bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary',
                    isCollapsed && 'justify-center px-2'
                  )}
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  {!isCollapsed && <span>{item.title}</span>}
                </Button>
              </Link>
            )
          })}
        </nav>
      </ScrollArea>

      {/* Self Service Link */}
      {!isCollapsed && (
        <div className="border-t border-sidebar-border p-4">
          <Link href={`/${locale}/dashboard/ess`}>
            <Button
              variant="ghost"
              className="w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent"
            >
              <User className="h-4 w-4" />
              <span>{t('ess')}</span>
            </Button>
          </Link>
        </div>
      )}
    </aside>
  )
}
