import { format, formatDistance, formatRelative, parseISO, isValid } from 'date-fns';
import { ru, enUS, zhCN, de } from 'date-fns/locale';
import type { Language } from '@/types';

const locales = { ru, en: enUS, zh: zhCN, de };

/** Форматирование даты */
export function formatDate(
  date: Date | string | number,
  lang: Language = 'ru',
  formatStr: string = 'dd MMMM yyyy'
): string {
  const d = typeof date === 'string' ? parseISO(date) : new Date(date);
  if (!isValid(d)) return '';
  return format(d, formatStr, { locale: locales[lang] });
}

/** Форматирование даты и времени */
export function formatDateTime(
  date: Date | string | number,
  lang: Language = 'ru'
): string {
  return formatDate(date, lang, 'dd MMMM yyyy, HH:mm');
}

/** Относительное время (например, "2 дня назад") */
export function formatRelativeTime(
  date: Date | string | number,
  lang: Language = 'ru'
): string {
  const d = typeof date === 'string' ? parseISO(date) : new Date(date);
  if (!isValid(d)) return '';
  return formatDistance(d, new Date(), { addSuffix: true, locale: locales[lang] });
}

/** Относительная дата (например, "вчера в 15:30") */
export function formatRelativeDate(
  date: Date | string | number,
  lang: Language = 'ru'
): string {
  const d = typeof date === 'string' ? parseISO(date) : new Date(date);
  if (!isValid(d)) return '';
  return formatRelative(d, new Date(), { locale: locales[lang] });
}

/** Форматирование диапазона дат */
export function formatDateRange(
  startDate: Date | string | number,
  endDate: Date | string | number,
  lang: Language = 'ru'
): string {
  const start = formatDate(startDate, lang, 'dd MMM');
  const end = formatDate(endDate, lang, 'dd MMM yyyy');
  return `${start} — ${end}`;
}

/** Форматирование длительности (ночей) */
export function formatNights(nights: number, lang: Language = 'ru'): string {
  const forms: Record<Language, [string, string, string]> = {
    ru: ['ночь', 'ночи', 'ночей'],
    en: ['night', 'nights', 'nights'],
    zh: ['晚', '晚', '晚'],
    de: ['Nacht', 'Nächte', 'Nächte'],
  };
  const f = forms[lang];
  const mod10 = nights % 10;
  const mod100 = nights % 100;
  let form: string;
  if (mod10 === 1 && mod100 !== 11) {
    form = f[0];
  } else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) {
    form = f[1];
  } else {
    form = f[2];
  }
  return `${nights} ${form}`;
}

/** Форматирование дней */
export function formatDays(days: number, lang: Language = 'ru'): string {
  const forms: Record<Language, [string, string, string]> = {
    ru: ['день', 'дня', 'дней'],
    en: ['day', 'days', 'days'],
    zh: ['天', '天', '天'],
    de: ['Tag', 'Tage', 'Tage'],
  };
  const f = forms[lang];
  const mod10 = days % 10;
  const mod100 = days % 100;
  let form: string;
  if (mod10 === 1 && mod100 !== 11) {
    form = f[0];
  } else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) {
    form = f[1];
  } else {
    form = f[2];
  }
  return `${days} ${form}`;
}

/** Парсинг даты из строки */
export function parseDate(dateStr: string): Date | null {
  const d = parseISO(dateStr);
  return isValid(d) ? d : null;
}

/** Проверка, является ли дата прошедшей */
export function isPastDate(date: Date | string | number): boolean {
  const d = typeof date === 'string' ? parseISO(date) : new Date(date);
  return d < new Date();
}

/** Проверка, является ли дата будущей */
export function isFutureDate(date: Date | string | number): boolean {
  const d = typeof date === 'string' ? parseISO(date) : new Date(date);
  return d > new Date();
}

/** Получить начало дня */
export function startOfDay(date: Date | string | number): Date {
  const d = typeof date === 'string' ? parseISO(date) : new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

/** Получить конец дня */
export function endOfDay(date: Date | string | number): Date {
  const d = typeof date === 'string' ? parseISO(date) : new Date(date);
  d.setHours(23, 59, 59, 999);
  return d;
}

/** Добавить дни к дате */
export function addDays(date: Date | string | number, days: number): Date {
  const d = typeof date === 'string' ? parseISO(date) : new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

/** Разница между датами в днях */
export function diffInDays(
  date1: Date | string | number,
  date2: Date | string | number
): number {
  const d1 = typeof date1 === 'string' ? parseISO(date1) : new Date(date1);
  const d2 = typeof date2 === 'string' ? parseISO(date2) : new Date(date2);
  const diff = Math.abs(d2.getTime() - d1.getTime());
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}