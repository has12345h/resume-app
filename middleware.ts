import { updateSession } from '@/lib/supabase/middleware'
import createMiddleware from 'next-intl/middleware'
import { type NextRequest, NextResponse } from 'next/server'
import { routing } from './i18n/routing'

const intlMiddleware = createMiddleware(routing)

export async function middleware(request: NextRequest) {
  // First, handle Supabase session
  const supabaseResponse = await updateSession(request)
  
  // If Supabase redirected, return that response
  if (supabaseResponse.headers.get('location')) {
    return supabaseResponse
  }

  // Then handle internationalization
  const response = intlMiddleware(request)
  
  // Copy Supabase cookies to the intl response
  supabaseResponse.cookies.getAll().forEach(cookie => {
    response.cookies.set(cookie.name, cookie.value, cookie)
  })
  
  return response
}

export const config = {
  matcher: [
    '/',
    '/(ar|en)/:path*',
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
