import type { Language } from '@/types';

/** Форматирование длительности */
export function formatDuration(
  minutes: number,
  lang: Language = 'ru',
  format: 'short' | 'long' = 'long'
): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  const labels: Record<Language, { hShort: string; mShort: string; hLong: string; mLong: string }> = {
    ru: { hShort: 'ч', mShort: 'мин', hLong: 'часов', mLong: 'минут' },
    en: { hShort: 'h', mShort: 'min', hLong: 'hours', mLong: 'minutes' },
    zh: { hShort: '小时', mShort: '分钟', hLong: '小时', mLong: '分钟' },
    de: { hShort: 'Std', mShort: 'Min', hLong: 'Stunden', mLong: 'Minuten' },
  };

  const l = labels[lang];

  if (format === 'short') {
    if (hours === 0) return `${mins}${l.mShort}`;
    if (mins === 0) return `${hours}${l.hShort}`;
    return `${hours}${l.hShort} ${mins}${l.mShort}`;
  }

  // Long format
  const hourStr = hours > 0 ? `${hours} ${getPluralForm(hours, lang === 'ru' ? ['час', 'часа', 'часов'] : lang === 'de' ? ['Stunde', 'Stunden', 'Stunden'] : lang === 'zh' ? ['小时', '小时', '小时'] : ['hour', 'hours', 'hours'])}` : '';
  const minStr = mins > 0 ? `${mins} ${getPluralForm(mins, lang === 'ru' ? ['минута', 'минуты', 'минут'] : lang === 'de' ? ['Minute', 'Minuten', 'Minuten'] : lang === 'zh' ? ['分钟', '分钟', '分钟'] : ['minute', 'minutes', 'minutes'])}` : '';

  if (hourStr && minStr) return `${hourStr} ${minStr}`;
  return hourStr || minStr || `0 ${l.mLong}`;
}

/** Форматирование времени чтения */
export function formatReadingTime(
  minutes: number,
  lang: Language = 'ru'
): string {
  if (minutes < 1) {
    const labels: Record<Language, string> = {
      ru: 'менее 1 мин',
      en: 'less than 1 min',
      zh: '少于1分钟',
      de: 'weniger als 1 Min',
    };
    return labels[lang];
  }

  const rounded = Math.max(1, Math.round(minutes));
  const labels: Record<Language, string> = {
    ru: `~${rounded} мин`,
    en: `~${rounded} min`,
    zh: `~${rounded}分钟`,
    de: `~${rounded} Min`,
  };
  return labels[lang];
}

/** Форматирование обратного отсчёта */
export function formatCountdown(totalSeconds: number): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
} {
  if (totalSeconds <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true };
  }

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isExpired: false };
}

/** Получение правильной формы множественного числа */
function getPluralForm(n: number, forms: [string, string, string]): string {
  const mod10 = n % 10;
  const mod100 = n % 100;

  if (mod10 === 1 && mod100 !== 11) return forms[0];
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return forms[1];
  return forms[2];
}