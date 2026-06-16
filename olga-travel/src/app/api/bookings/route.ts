import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import { z } from 'zod';

const bookingSchema = z.object({
  name: z.string().min(2, 'Имя обязательно'),
  phone: z.string().min(10, 'Телефон обязателен'),
  email: z.string().email('Некорректный email').optional().or(z.literal('')),
  contactMethod: z.enum(['whatsapp', 'telegram', 'call']).default('whatsapp'),
  country: z.string().optional(),
  dates: z.string().optional(),
  people: z.coerce.number().min(1).optional(),
  budget: z.string().optional(),
  comment: z.string().optional(),
  tourId: z.string().optional(),
});

/**
 * POST /api/bookings
 * Создание новой заявки (публичный endpoint)
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = bookingSchema.parse(body);

    const booking = await prisma.booking.create({
      data: {
        name: data.name,
        phone: data.phone,
        email: data.email || null,
        contactMethod: data.contactMethod,
        country: data.country || null,
        dates: data.dates || null,
        people: data.people || null,
        budget: data.budget || null,
        comment: data.comment || null,
        tourId: data.tourId || null,
        status: 'NEW',
      },
    });

    // TODO: Отправка уведомления в Telegram
    // await sendTelegramNotification(booking);

    return NextResponse.json(
      { success: true, data: booking, message: 'Заявка отправлена!' },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: 'Ошибка валидации', details: error.errors },
        { status: 400 }
      );
    }

    console.error('Booking create error:', error);
    return NextResponse.json(
      { success: false, error: 'Ошибка создания заявки' },
      { status: 500 }
    );
  }
}

/**
 * GET /api/bookings
 * Получение списка заявок (только для админа)
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const status = searchParams.get('status');

    const where: Record<string, unknown> = {};
    if (status) where.status = status;

    const [bookings, total] = await Promise.all([
      prisma.booking.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
        include: {
          tour: {
            select: {
              title: true,
              slug: true,
            },
          },
        },
      }),
      prisma.booking.count({ where }),
    ]);

    return NextResponse.json({
      success: true,
      data: bookings,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Bookings list error:', error);
    return NextResponse.json(
      { success: false, error: 'Ошибка получения заявок' },
      { status: 500 }
    );
  }
}