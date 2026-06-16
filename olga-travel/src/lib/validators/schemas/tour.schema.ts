import { z } from 'zod';
import { TourType, GroupType, Status } from '@prisma/client';

/**
 * Схема валидации тура
 */
export const tourSchema = z.object({
  // Основное
  title: z.record(z.string(), z.string().min(1)).refine(
    (val) => val.ru && val.ru.length > 0,
    { message: 'Название на русском обязательно' }
  ),
  subtitle: z.record(z.string(), z.string()).optional(),
  description: z.record(z.string(), z.string().min(10)).refine(
    (val) => val.ru && val.ru.length >= 10,
    { message: 'Описание на русском обязательно (мин. 10 символов)' }
  ),
  excerpt: z.record(z.string(), z.string().max(300)).optional(),

  // Местоположение
  country: z.string().min(1, 'Страна обязательна'),
  city: z.string().optional(),

  // Параметры
  type: z.array(z.nativeEnum(TourType)).min(1, 'Выберите хотя бы один тип'),
  duration: z.number().int().min(1, 'Минимум 1 день').max(365, 'Максимум 365 дней'),
  difficulty: z.number().int().min(1).max(5).default(1),
  groupType: z.nativeEnum(GroupType).default('BOTH'),
  maxPeople: z.number().int().min(1).optional(),

  // Цены
  price: z.number().positive('Цена должна быть положительной'),
  oldPrice: z.number().positive().optional(),
  currency: z.string().default('RUB'),

  // Включено/не включено
  included: z.record(z.string(), z.array(z.string())).optional(),
  excluded: z.record(z.string(), z.array(z.string())).optional(),

  // Программа
  program: z.array(z.object({
    day: z.number().int().min(1),
    title: z.record(z.string(), z.string().min(1)),
    description: z.record(z.string(), z.string().min(1)),
  })).optional(),

  // Что взять
  whatToTake: z.record(z.string(), z.array(z.string())).optional(),

  // Медиа
  images: z.array(z.string().url()).default([]),
  video: z.string().url().optional().or(z.literal('')),

  // Бейджи
  isHot: z.boolean().default(false),
  isNew: z.boolean().default(false),
  isPremium: z.boolean().default(false),
  isBestSeller: z.boolean().default(false),

  // Шаблон
  templateId: z.string().optional(),

  // Статус
  status: z.nativeEnum(Status).default('DRAFT'),

  // SEO
  seo: z.object({
    metaTitle: z.record(z.string(), z.string()).optional(),
    metaDescription: z.record(z.string(), z.string()).optional(),
    keywords: z.record(z.string(), z.array(z.string())).optional(),
    ogImage: z.string().url().optional(),
    canonical: z.string().url().optional(),
    noIndex: z.boolean().default(false),
  }).optional(),
});

export type TourInput = z.infer<typeof tourSchema>;

/**
 * Схема для создания тура
 */
export const createTourSchema = tourSchema;

/**
 * Схема для обновления тура (все поля опциональны)
 */
export const updateTourSchema = tourSchema.partial();

/**
 * Схема для фильтров туров
 */
export const tourFiltersSchema = z.object({
  country: z.string().optional(),
  type: z.array(z.nativeEnum(TourType)).optional(),
  minPrice: z.coerce.number().optional(),
  maxPrice: z.coerce.number().optional(),
  minDuration: z.coerce.number().optional(),
  maxDuration: z.coerce.number().optional(),
  difficulty: z.coerce.number().min(1).max(5).optional(),
  groupType: z.nativeEnum(GroupType).optional(),
  isHot: z.coerce.boolean().optional(),
  isNew: z.coerce.boolean().optional(),
  isPremium: z.coerce.boolean().optional(),
  search: z.string().optional(),
  sort: z.enum(['popular', 'price_asc', 'price_desc', 'newest']).default('popular'),
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(12),
});

export type TourFilters = z.infer<typeof tourFiltersSchema>;