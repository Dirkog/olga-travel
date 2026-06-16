/** Форматирование номера телефона */
export function formatPhone(phone: string, countryCode: string = '7'): string {
  // Удаляем все нецифровые символы
  const digits = phone.replace(/\D/g, '');

  // Российский номер
  if (countryCode === '7' && digits.length === 11) {
    return `+7 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7, 9)}-${digits.slice(9)}`;
  }

  // Международный формат
  if (digits.length > 10) {
    const cc = digits.slice(0, digits.length - 10);
    const rest = digits.slice(-10);
    return `+${cc} (${rest.slice(0, 3)}) ${rest.slice(3, 6)}-${rest.slice(6, 8)}-${rest.slice(8)}`;
  }

  return phone;
}

/** Нормализация номера телефона (только цифры) */
export function normalizePhone(phone: string): string {
  return phone.replace(/\D/g, '');
}

/** Валидация номера телефона */
export function isValidPhone(phone: string): boolean {
  const digits = normalizePhone(phone);
  return digits.length >= 10 && digits.length <= 15;
}

/** Получить код страны из номера */
export function getCountryCode(phone: string): string {
  const digits = normalizePhone(phone);
  if (digits.startsWith('7') && digits.length === 11) return 'RU';
  if (digits.startsWith('1') && digits.length === 11) return 'US';
  if (digits.startsWith('86') && digits.length >= 12) return 'CN';
  if (digits.startsWith('49') && digits.length >= 11) return 'DE';
  return '';
}

/** Маска для ввода телефона */
export function getPhoneMask(countryCode: string = '7'): string {
  const masks: Record<string, string> = {
    '7': '+7 (___) ___-__-__',
    '1': '+1 (___) ___-____',
    '86': '+86 __ ____ ____',
    '49': '+49 ___ _______',
  };
  return masks[countryCode] || '+_ ___ ___ ____';
}

/** Применение маски к номеру */
export function applyPhoneMask(phone: string, countryCode: string = '7'): string {
  const digits = normalizePhone(phone);
  const mask = getPhoneMask(countryCode);
  let result = '';
  let digitIndex = 0;

  for (let i = 0; i < mask.length && digitIndex < digits.length; i++) {
    if (mask[i] === '_') {
      result += digits[digitIndex];
      digitIndex++;
    } else {
      result += mask[i];
    }
  }

  return result;
}