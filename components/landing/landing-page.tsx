'use client'

import { useTranslations, useLocale } from 'next-intl'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Users,
  CreditCard,
  Clock,
  Calendar,
  BarChart3,
  Briefcase,
  Shield,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Building2,
  Globe,
  Moon,
  Sun,
} from 'lucide-react'
import { useTheme } from 'next-themes'
import { LanguageSwitcher } from '@/components/layout/language-switcher'

export function LandingPage() {
  const t = useTranslations('landing')
  const tNav = useTranslations('nav')
  const locale = useLocale()
  const isRTL = locale === 'ar'
  const { theme, setTheme } = useTheme()
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight

  const features = [
    {
      icon: Users,
      title: t('features.employeeManagement'),
      description: t('features.employeeManagementDesc'),
    },
    {
      icon: CreditCard,
      title: t('features.payroll'),
      description: t('features.payrollDesc'),
    },
    {
      icon: Clock,
      title: t('features.attendance'),
      description: t('features.attendanceDesc'),
    },
    {
      icon: Calendar,
      title: t('features.leaves'),
      description: t('features.leavesDesc'),
    },
    {
      icon: BarChart3,
      title: t('features.performance'),
      description: t('features.performanceDesc'),
    },
    {
      icon: Briefcase,
      title: t('features.recruitment'),
      description: t('features.recruitmentDesc'),
    },
  ]

  const complianceItems = [
    { label: t('compliance.gosi'), icon: Shield },
    { label: t('compliance.wps'), icon: CreditCard },
    { label: t('compliance.mol'), icon: Building2 },
    { label: t('compliance.nitaqat'), icon: BarChart3 },
  ]

  const plans = [
    {
      name: isRTL ? 'المبتدئة' : 'Starter',
      price: '299',
      employees: '25',
      features: ['employees', 'payroll', 'attendance', 'leaves'],
    },
    {
      name: isRTL ? 'المهنية' : 'Professional',
      price: '599',
      employees: '100',
      features: ['employees', 'payroll', 'attendance', 'leaves', 'recruitment', 'performance', 'wps'],
      popular: true,
    },
    {
      name: isRTL ? 'المؤسسية' : 'Enterprise',
      price: '999',
      employees: '500',
      features: ['employees', 'payroll', 'attendance', 'leaves', 'recruitment', 'performance', 'wps', 'api', 'custom_reports'],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Building2 className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold">
              {isRTL ? 'موارد' : 'Mawarid'}
            </span>
          </div>

          <nav className="hidden items-center gap-6 md:flex">
            <Link href="#features" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              {isRTL ? 'المميزات' : 'Features'}
            </Link>
            <Link href="#pricing" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              {isRTL ? 'الأسعار' : 'Pricing'}
            </Link>
            <Link href="#compliance" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              {isRTL ? 'التوافق' : 'Compliance'}
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
            <Link href={`/${locale}/auth/login`}>
              <Button variant="ghost">{isRTL ? 'تسجيل الدخول' : 'Login'}</Button>
            </Link>
            <Link href={`/${locale}/auth/register`}>
              <Button>{t('hero.cta')}</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="container mx-auto px-4 text-center">
          <Badge variant="secondary" className="mb-4">
            {isRTL ? '14 يوم تجربة مجانية' : '14-day free trial'}
          </Badge>
          <h1 className="mx-auto max-w-4xl text-balance text-4xl font-bold tracking-tight md:text-6xl">
            {t('hero.title')}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
            {t('hero.subtitle')}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href={`/${locale}/auth/register`}>
              <Button size="lg" className="gap-2">
                {t('hero.cta')}
                <ArrowIcon className="h-4 w-4" />
              </Button>
            </Link>
            <Button size="lg" variant="outline">
              {t('hero.demo')}
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="border-t bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">{t('features.title')}</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Card key={index} className="transition-shadow hover:shadow-lg">
                <CardHeader>
                  <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance Section */}
      <section id="compliance" className="border-t py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">{t('compliance.title')}</h2>
          </div>
          <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2 lg:grid-cols-4">
            {complianceItems.map((item, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-success/10 text-success">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <p className="font-medium">{item.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="border-t bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">{t('pricing.title')}</h2>
          </div>
          <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-3">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={`relative ${plan.popular ? 'border-primary shadow-lg' : ''}`}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
                    {isRTL ? 'الأكثر شيوعاً' : 'Most Popular'}
                  </Badge>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground"> {isRTL ? 'ريال' : 'SAR'}{t('pricing.perMonth')}</span>
                  </div>
                  <CardDescription className="mt-2">
                    {isRTL ? `حتى ${plan.employees} موظف` : `Up to ${plan.employees} employees`}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-success" />
                        <span className="text-sm">
                          {isRTL 
                            ? feature === 'employees' ? 'إدارة الموظفين'
                              : feature === 'payroll' ? 'نظام الرواتب'
                              : feature === 'attendance' ? 'الحضور والانصراف'
                              : feature === 'leaves' ? 'إدارة الإجازات'
                              : feature === 'recruitment' ? 'التوظيف'
                              : feature === 'performance' ? 'تقييم الأداء'
                              : feature === 'wps' ? 'ملف حماية الأجور'
                              : feature === 'api' ? 'واجهة برمجية'
                              : 'تقارير مخصصة'
                            : feature === 'employees' ? 'Employee Management'
                              : feature === 'payroll' ? 'Payroll System'
                              : feature === 'attendance' ? 'Attendance'
                              : feature === 'leaves' ? 'Leave Management'
                              : feature === 'recruitment' ? 'Recruitment'
                              : feature === 'performance' ? 'Performance'
                              : feature === 'wps' ? 'WPS File'
                              : feature === 'api' ? 'API Access'
                              : 'Custom Reports'
                          }
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Button className="mt-6 w-full" variant={plan.popular ? 'default' : 'outline'}>
                    {t('cta.button')}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold md:text-4xl">{t('cta.title')}</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            {t('cta.subtitle')}
          </p>
          <Link href={`/${locale}/auth/register`}>
            <Button size="lg" className="mt-8 gap-2">
              {t('cta.button')}
              <ArrowIcon className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/30 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Building2 className="h-4 w-4" />
              </div>
              <span className="font-bold">{isRTL ? 'موارد' : 'Mawarid'}</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} {isRTL ? 'موارد' : 'Mawarid'}. {t('footer.rights')}
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
