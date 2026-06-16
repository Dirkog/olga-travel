import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { nanoid } from 'nanoid';
import { prisma } from '@/lib/db/prisma';
import APP_CONFIG from '@/config/app.config';

/**
 * POST /api/auth/login
 * Авторизация администратора
 */
export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: 'Email и пароль обязательны' },
        { status: 400 }
      );
    }

    // Поиск пользователя
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Неверный email или пароль' },
        { status: 401 }
      );
    }

    // Проверка блокировки
    if (user.lockedUntil && user.lockedUntil > new Date()) {
      const minutesLeft = Math.ceil((user.lockedUntil.getTime() - Date.now()) / 60000);
      return NextResponse.json(
        { success: false, error: `Аккаунт заблокирован. Попробуйте через ${minutesLeft} мин.` },
        { status: 423 }
      );
    }

    // Проверка пароля
    const isValid = await bcrypt.compare(password, user.passwordHash);

    if (!isValid) {
      // Увеличиваем счётчик попыток
      const attempts = user.loginAttempts + 1;
      const shouldLock = attempts >= APP_CONFIG.security.maxLoginAttempts;

      await prisma.user.update({
        where: { id: user.id },
        data: {
          loginAttempts: attempts,
          lockedUntil: shouldLock
            ? new Date(Date.now() + APP_CONFIG.security.lockoutDuration)
            : undefined,
        },
      });

      // Логируем неудачную попытку
      await prisma.loginLog.create({
        data: {
          userId: user.id,
          email: email.toLowerCase(),
          success: false,
          reason: 'Invalid password',
          ip: request.headers.get('x-forwarded-for') || 'unknown',
          userAgent: request.headers.get('user-agent') || 'unknown',
        },
      });

      return NextResponse.json(
        { success: false, error: 'Неверный email или пароль' },
        { status: 401 }
      );
    }

    // Создание сессии
    const token = nanoid(64);
    const refreshToken = nanoid(64);
    const expiresAt = new Date(Date.now() + APP_CONFIG.security.sessionDuration);

    await prisma.session.create({
      data: {
        userId: user.id,
        token,
        refreshToken,
        ip: request.headers.get('x-forwarded-for') || 'unknown',
        userAgent: request.headers.get('user-agent') || 'unknown',
        expiresAt,
      },
    });

    // Сброс счётчика попыток и обновление lastLogin
    await prisma.user.update({
      where: { id: user.id },
      data: {
        loginAttempts: 0,
        lockedUntil: null,
        lastLoginAt: new Date(),
      },
    });

    // Логируем успешный вход
    await prisma.loginLog.create({
      data: {
        userId: user.id,
        email: email.toLowerCase(),
        success: true,
        ip: request.headers.get('x-forwarded-for') || 'unknown',
        userAgent: request.headers.get('user-agent') || 'unknown',
      },
    });

    // Установка cookie
    const response = NextResponse.json({
      success: true,
      data: {
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        },
      },
    });

    response.cookies.set('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: APP_CONFIG.security.sessionDuration / 1000,
      path: '/',
    });

    response.cookies.set('refresh_token', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: APP_CONFIG.security.sessionDuration / 1000 * 7,
      path: '/',
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, error: 'Внутренняя ошибка сервера' },
      { status: 500 }
    );
  }
}