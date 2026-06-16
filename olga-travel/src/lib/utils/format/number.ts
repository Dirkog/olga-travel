import type { Language } from '@/types';

/** Форматирование числа с разделителями */
export function formatNumber(
  num: number,
  lang: Language = 'ru',
  options: { decimals?: number; compact?: boolean } = {}
): string {
  const { decimals, compact = false } = options;

  if (compact) {
    if (num >= 1000000000) {
      return `${(num / 1000000000).toFixed(1)}B`;
    }
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    }
    if (num >= 10000) {
      return `${(num / 1000).toFixed(0)}K`;
    }
  }

  const locale = lang === 'ru' ? 'ru-RU' : lang === 'zh' ? 'zh-CN' : lang === 'de' ? 'de-DE' : 'en-US';
  return num.toLocaleString(locale, {
    minimumFractionDigits: decimals ?? 0,
    maximumFractionDigits: decimals ?? 2,
  });
}

/** Форматирование процента */
export function formatPercent(
  value: number,
  lang: Language = 'ru',
  decimals: number = 0
): string {
  const locale = lang === 'ru' ? 'ru-RU' : lang === 'zh' ? 'zh-CN' : lang === 'de' ? 'de-DE' : 'en-US';
  return value.toLocaleString(locale, {
    style: 'percent',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/** Форматирование рейтинга (звёзды) */
export function formatRating(rating: number, maxStars: number = 5): {
  full: number;
  half: boolean;
  empty: number;
} {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  const empty = maxStars - full - (half ? 1 : 0);
  return { full, half, empty };
}

/** Округление до ближайшего шага */
export function roundToStep(value: number, step: number = 1): number {
  return Math.round(value / step) * step;
}

/** Ограничение числа в диапазоне */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** Генерация случайного числа в диапазоне */
export function randomInRange(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** Вычисление процента */
export function calculatePercent(value: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((value / total) * 100);
}

/** Форматирование размера файла */
export function formatFileSize(bytes: number, lang: Language = 'ru'): string {
  if (bytes === 0) return '0 B';

  const units: Record<Language, string[]> = {
    ru: ['Б', 'КБ', 'МБ', 'ГБ', 'ТБ'],
    en: ['B', 'KB', 'MB', 'GB', 'TB'],
    zh: ['B', 'KB', 'MB', 'GB', 'TB'],
    de: ['B', 'KB', 'MB', 'GB', 'TB'],
  };

  const k = 1024;
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  const value = bytes / Math.pow(k, i);

  return `${formatNumber(value, lang, { decimals: i > 0 ? 1 : 0 })} ${units[lang][i]}`;
}