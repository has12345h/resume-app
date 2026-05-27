'use client'

import { useTranslations, useLocale } from 'next-intl'
import { useRouter } from 'next/navigation'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Badge } from '@/components/ui/badge'
import { LanguageSwitcher } from '@/components/layout/language-switcher'
import { createClient } from '@/lib/supabase/client'
import {
  Search,
  Bell,
  Moon,
  Sun,
  User,
  Settings,
  LogOut,
  HelpCircle,
} from 'lucide-react'
import type { User as SupabaseUser } from '@supabase/supabase-js'

interface DashboardHeaderProps {
  user: SupabaseUser
}

export function DashboardHeader({ user }: DashboardHeaderProps) {
  const t = useTranslations('auth')
  const tNav = useTranslations('nav')
  const locale = useLocale()
  const router = useRouter()
  const { theme, setTheme } = useTheme()
  const isRTL = locale === 'ar'

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push(`/${locale}/auth/login`)
    router.refresh()
  }

  const getUserInitials = () => {
    const name = user.user_metadata?.full_name || user.email || ''
    if (!name) return 'U'
    const parts = name.split(' ')
    return parts.length > 1
      ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
      : name.substring(0, 2).toUpperCase()
  }

  return (
    <header className="flex h-16 items-center justify-between border-b bg-card px-4 md:px-6">
      {/* Search */}
      <div className="relative hidden w-full max-w-sm md:block">
        <Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder={isRTL ? 'بحث...' : 'Search...'}
          className="ps-10"
        />
      </div>

      {/* Mobile Search Button */}
      <Button variant="ghost" size="icon" className="md:hidden">
        <Search className="h-5 w-5" />
      </Button>

      {/* Right Side */}
      <div className="flex items-center gap-2">
        {/* Language Switcher */}
        <LanguageSwitcher />

        {/* Theme Toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        >
          <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>

        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <Badge className="absolute -end-1 -top-1 h-5 w-5 rounded-full p-0 text-xs">
                3
              </Badge>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel>
              {isRTL ? 'الإشعارات' : 'Notifications'}
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="flex flex-col items-start gap-1 p-3">
              <p className="font-medium">
                {isRTL ? 'طلب إجازة جديد' : 'New Leave Request'}
              </p>
              <p className="text-sm text-muted-foreground">
                {isRTL ? 'أحمد محمد قدم طلب إجازة' : 'Ahmed Mohamed submitted a leave request'}
              </p>
              <p className="text-xs text-muted-foreground">
                {isRTL ? 'منذ 5 دقائق' : '5 minutes ago'}
              </p>
            </DropdownMenuItem>
            <DropdownMenuItem className="flex flex-col items-start gap-1 p-3">
              <p className="font-medium">
                {isRTL ? 'انتهاء إقامة' : 'Iqama Expiring'}
              </p>
              <p className="text-sm text-muted-foreground">
                {isRTL ? 'إقامة محمد علي تنتهي خلال 30 يوم' : "Mohamed Ali's Iqama expires in 30 days"}
              </p>
              <p className="text-xs text-muted-foreground">
                {isRTL ? 'منذ ساعة' : '1 hour ago'}
              </p>
            </DropdownMenuItem>
            <DropdownMenuItem className="flex flex-col items-start gap-1 p-3">
              <p className="font-medium">
                {isRTL ? 'معالجة الرواتب' : 'Payroll Processed'}
              </p>
              <p className="text-sm text-muted-foreground">
                {isRTL ? 'تمت معالجة رواتب شهر أبريل' : 'April payroll has been processed'}
              </p>
              <p className="text-xs text-muted-foreground">
                {isRTL ? 'منذ يوم' : '1 day ago'}
              </p>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="gap-2 px-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src={user.user_metadata?.avatar_url} />
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {getUserInitials()}
                </AvatarFallback>
              </Avatar>
              <span className="hidden md:inline-block">
                {user.user_metadata?.full_name || user.email?.split('@')[0]}
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <p className="font-medium">{user.user_metadata?.full_name || isRTL ? 'المستخدم' : 'User'}</p>
              <p className="text-sm font-normal text-muted-foreground">{user.email}</p>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="h-4 w-4 ltr:mr-2 rtl:ml-2" />
              {isRTL ? 'الملف الشخصي' : 'Profile'}
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="h-4 w-4 ltr:mr-2 rtl:ml-2" />
              {tNav('settings')}
            </DropdownMenuItem>
            <DropdownMenuItem>
              <HelpCircle className="h-4 w-4 ltr:mr-2 rtl:ml-2" />
              {isRTL ? 'المساعدة' : 'Help'}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleSignOut} className="text-destructive">
              <LogOut className="h-4 w-4 ltr:mr-2 rtl:ml-2" />
              {t('logout')}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
