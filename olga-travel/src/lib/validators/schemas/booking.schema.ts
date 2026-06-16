import { z } from 'zod';

/**
 * Схема валидации заявки
 */
export const bookingSchema = z.object({
  name: z
    .string()
    .min(2, 'Имя должно содержать минимум 2 символа')
    .max(100, 'Имя не может быть длиннее 100 символов')
    .trim(),

  phone: z
    .string()
    .min(10, 'Телефон должен содержать минимум 10 цифр')
    .max(20, 'Телефон не может быть длиннее 20 символов')
    .regex(/^[\d\s\+\-\(\)]+$/, 'Некорректный формат телефона'),

  email: z
    .string()
    .email('Некорректный email')
    .optional()
    .or(z.literal('')),

  contactMethod: z
    .enum(['whatsapp', 'telegram', 'call'])
    .default('whatsapp'),

  country: z
    .string()
    .max(100)
    .optional(),

  dates: z
    .string()
    .max(200)
    .optional(),

  people: z
    .number()
    .int()
    .min(1, 'Минимум 1 человек')
    .max(50, 'Максимум 50 человек')
    .optional(),

  budget: z
    .string()
    .max(200)
    .optional(),

  comment: z
    .string()
    .max(1000, 'Комментарий не может быть длиннее 1000 символов')
    .optional(),

  tourId: z
    .string()
    .optional(),
});

export type BookingInput = z.infer<typeof bookingSchema>;

/**
 * Схема для обновления статуса заявки
 */
export const updateBookingStatusSchema = z.object({
  status: z.enum(['NEW', 'IN_PROGRESS', 'COMPLETED', 'ARCHIVED']),
  notes: z.string().max(500).optional(),
});