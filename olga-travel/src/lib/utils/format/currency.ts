import type { Language } from '@/types';

const currencyConfig: Record<string, { symbol: string; position: 'before' | 'after'; space: boolean }> = {
  RUB: { symbol: '₽', position: 'after', space: true },
  USD: { symbol: '$', position: 'before', space: false },
  EUR: { symbol: '€', position: 'before', space: false },
  CNY: { symbol: '¥', position: 'before', space: false },
};

const currencyNames: Record<string, Record<Language, string>> = {
  RUB: { ru: 'Российский рубль', en: 'Russian Ruble', zh: '俄罗斯卢布', de: 'Russischer Rubel' },
  USD: { ru: 'Доллар США', en: 'US Dollar', zh: '美元', de: 'US-Dollar' },
  EUR: { ru: 'Евро', en: 'Euro', zh: '欧元', de: 'Euro' },
  CNY: { ru: 'Китайский юань', en: 'Chinese Yuan', zh: '人民币', de: 'Chinesischer Yuan' },
};

/** Форматирование валюты */
export function formatCurrency(
  amount: number,
  currency: string = 'RUB',
  lang: Language = 'ru',
  options: { showSymbol?: boolean; showCode?: boolean; compact?: boolean } = {}
): string {
  const { showSymbol = true, showCode = false, compact = false } = options;
  const config = currencyConfig[currency] || currencyConfig.RUB;

  // Форматирование числа
  let formatted: string;
  if (compact && amount >= 1000) {
    if (amount >= 1000000) {
      formatted = `${(amount / 1000000).toFixed(1)}M`;
    } else if (amount >= 10000) {
      formatted = `${(amount / 1000).toFixed(0)}K`;
    } else {
      formatted = amount.toLocaleString(lang === 'ru' ? 'ru-RU' : lang === 'zh' ? 'zh-CN' : lang === 'de' ? 'de-DE' : 'en-US');
    }
  } else {
    formatted = amount.toLocaleString(lang === 'ru' ? 'ru-RU' : lang === 'zh' ? 'zh-CN' : lang === 'de' ? 'de-DE' : 'en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    });
  }

  // Добавление символа/кода
  if (showSymbol && showCode) {
    return config.position === 'before'
      ? `${config.symbol}${config.space ? ' ' : ''}${formatted} ${currency}`
      : `${formatted}${config.space ? ' ' : ''}${config.symbol} ${currency}`;
  }

  if (showSymbol) {
    return config.position === 'before'
      ? `${config.symbol}${config.space ? ' ' : ''}${formatted}`
      : `${formatted}${config.space ? ' ' : ''}${config.symbol}`;
  }

  if (showCode) {
    return `${formatted} ${currency}`;
  }

  return formatted;
}

/** Форматирование цены со скидкой */
export function formatPriceWithDiscount(
  price: number,
  oldPrice: number | undefined,
  currency: string = 'RUB',
  lang: Language = 'ru'
): { price: string; oldPrice?: string; discount?: string } {
  const result: { price: string; oldPrice?: string; discount?: string } = {
    price: formatCurrency(price, currency, lang),
  };

  if (oldPrice && oldPrice > price) {
    result.oldPrice = formatCurrency(oldPrice, currency, lang);
    const discountPercent = Math.round(((oldPrice - price) / oldPrice) * 100);
    result.discount = `-${discountPercent}%`;
  }

  return result;
}

/** Получить символ валюты */
export function getCurrencySymbol(currency: string): string {
  return currencyConfig[currency]?.symbol || currency;
}

/** Получить название валюты */
export function getCurrencyName(currency: string, lang: Language = 'ru'): string {
  return currencyNames[currency]?.[lang] || currency;
}

/** Конвертация валют (упрощённая, без API) */
export function convertCurrency(
  amount: number,
  from: string,
  to: string,
  rates: Record<string, number> = {}
): number {
  if (from === to) return amount;
  const fromRate = rates[from] || 1;
  const toRate = rates[to] || 1;
  return Math.round((amount / fromRate) * toRate);
}