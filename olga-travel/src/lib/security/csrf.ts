import { NextRequest } from 'next/server';
import { nanoid } from 'nanoid';

const CSRF_SECRET = process.env.CSRF_SECRET || 'csrf-secret-change-me';
const CSRF_TOKEN_LENGTH = 64;

/**
 * Генерация CSRF токена
 */
export function generateCsrfToken(): string {
  return nanoid(CSRF_TOKEN_LENGTH);
}

/**
 * Валидация CSRF токена из запроса
 */
export function validateCsrfToken(request: NextRequest): boolean {
  // Пропускаем GET, HEAD, OPTIONS
  if (['GET', 'HEAD', 'OPTIONS'].includes(request.method)) {
    return true;
  }

  // Проверяем токен в заголовке
  const headerToken = request.headers.get('x-csrf-token');

  // Проверяем токен в cookie
  const cookieToken = request.cookies.get('csrf_token')?.value;

  if (!headerToken || !cookieToken) {
    return false;
  }

  // Сравниваем токены
  return headerToken === cookieToken;
}

/**
 * Middleware для CSRF защиты
 */
export function csrfProtection(request: NextRequest): { valid: boolean; token: string } {
  const token = generateCsrfToken();
  const valid = validateCsrfToken(request);

  return { valid, token };
}