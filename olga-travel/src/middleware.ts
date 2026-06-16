import { NextRequest, NextResponse } from 'next/server';
import APP_CONFIG from '@/config/app.config';

/**
 * Next.js Middleware
 * Обработка мультиязычности и безопасности
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Пропускаем статические файлы и API
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/favicon') ||
    pathname.startsWith('/images') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // Проверка наличия языкового префикса
  const pathnameHasLocale = APP_CONFIG.languages.some(
    (lang) => pathname.startsWith(`/${lang}/`) || pathname === `/${lang}`
  );

  if (pathnameHasLocale) {
    // Добавляем security headers
    const response = NextResponse.next();
    response.headers.set('X-Content-Type-Options', 'nosniff');
    response.headers.set('X-Frame-Options', 'SAMEORIGIN');
    response.headers.set('X-XSS-Protection', '1; mode=block');
    response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    return response;
  }

  // Определение языка
  const locale = getLocale(request);

  // Редирект с языковым префиксом
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname}`;

  return NextResponse.redirect(url);
}

/**
 * Определение языка из запроса
 */
function getLocale(request: NextRequest): string {
  // 1. Проверяем cookie
  const cookieLocale = request.cookies.get('preferred_language')?.value;
  if (cookieLocale && APP_CONFIG.languages.includes(cookieLocale as typeof APP_CONFIG.languages[number])) {
    return cookieLocale;
  }

  // 2. Проверяем Accept-Language header
  const acceptLanguage = request.headers.get('accept-language');
  if (acceptLanguage) {
    const preferred = acceptLanguage.split(',')[0].split('-')[0].toLowerCase();
    if (APP_CONFIG.languages.includes(preferred as typeof APP_CONFIG.languages[number])) {
      return preferred;
    }
  }

  // 3. Язык по умолчанию
  return APP_CONFIG.defaultLanguage;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|images|public/).*)',
  ],
};