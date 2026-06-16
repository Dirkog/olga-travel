import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import { z } from 'zod';

const querySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(12),
  country: z.string().optional(),
  type: z.string().optional(),
  minPrice: z.coerce.number().optional(),
  maxPrice: z.coerce.number().optional(),
  search: z.string().optional(),
  sort: z.enum(['popular', 'price_asc', 'price_desc', 'newest']).default('popular'),
  lang: z.enum(['ru', 'en', 'zh', 'de']).default('ru'),
});

/**
 * GET /api/tours
 * Получение списка туров с фильтрами и пагинацией
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const params = querySchema.parse(Object.fromEntries(searchParams));

    const { page, limit, country, type, minPrice, maxPrice, search, sort, lang } = params;

    // Построение условий фильтрации
    const where: Record<string, unknown> = {
      status: 'PUBLISHED',
    };

    if (country) {
      where.country = country;
    }

    if (type) {
      where.type = { has: type };
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      where.price = {};
      if (minPrice !== undefined) (where.price as Record<string, number>).gte = minPrice;
      if (maxPrice !== undefined) (where.price as Record<string, number>).lte = maxPrice;
    }

    if (search) {
      where.OR = [
        { title: { path: [lang], string_contains: search } },
        { description: { path: [lang], string_contains: search } },
        { country: { contains: search, mode: 'insensitive' } },
        { city: { contains: search, mode: 'insensitive' } },
      ];
    }

    // Сортировка
    const orderBy: Record<string, string> = {};
    switch (sort) {
      case 'price_asc':
        orderBy.price = 'asc';
        break;
      case 'price_desc':
        orderBy.price = 'desc';
        break;
      case 'newest':
        orderBy.createdAt = 'desc';
        break;
      case 'popular':
      default:
        orderBy.views = 'desc';
        break;
    }

    // Запрос
    const [tours, total] = await Promise.all([
      prisma.tour.findMany({
        where,
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
        select: {
          id: true,
          slug: true,
          title: true,
          subtitle: true,
          excerpt: true,
          country: true,
          city: true,
          type: true,
          duration: true,
          price: true,
          oldPrice: true,
          currency: true,
          images: true,
          rating: true,
          reviewsCount: true,
          isHot: true,
          isNew: true,
          isPremium: true,
          publishedAt: true,
        },
      }),
      prisma.tour.count({ where }),
    ]);

    return NextResponse.json({
      success: true,
      data: tours,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNext: page * limit < total,
        hasPrev: page > 1,
      },
    });
  } catch (error) {
    console.error('Tours list error:', error);
    return NextResponse.json(
      { success: false, error: 'Ошибка получения списка туров' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/tours
 * Создание нового тура (только для админа)
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // TODO: Проверка авторизации

    const tour = await prisma.tour.create({
      data: {
        slug: body.slug,
        title: body.title,
        subtitle: body.subtitle,
        description: body.description,
        excerpt: body.excerpt,
        country: body.country,
        city: body.city,
        type: body.type || [],
        duration: body.duration,
        price: body.price,
        oldPrice: body.oldPrice,
        currency: body.currency || 'RUB',
        included: body.included,
        excluded: body.excluded,
        program: body.program,
        whatToTake: body.whatToTake,
        difficulty: body.difficulty || 1,
        groupType: body.groupType || 'BOTH',
        maxPeople: body.maxPeople,
        images: body.images || [],
        video: body.video,
        isHot: body.isHot || false,
        isNew: body.isNew || false,
        isPremium: body.isPremium || false,
        templateId: body.templateId,
        status: body.status || 'DRAFT',
      },
    });

    return NextResponse.json({ success: true, data: tour }, { status: 201 });
  } catch (error) {
    console.error('Tour create error:', error);
    return NextResponse.json(
      { success: false, error: 'Ошибка создания тура' },
      { status: 500 }
    );
  }
}