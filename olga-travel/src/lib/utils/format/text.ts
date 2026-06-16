/** Обрезка текста с многоточием */
export function truncate(text: string, maxLength: number, suffix: string = '...'): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - suffix.length).trim() + suffix;
}

/** Обрезка текста по словам */
export function truncateWords(text: string, maxWords: number, suffix: string = '...'): string {
  const words = text.split(/\s+/);
  if (words.length <= maxWords) return text;
  return words.slice(0, maxWords).join(' ') + suffix;
}

/** Капитализация первой буквы */
export function capitalize(text: string): string {
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Преобразование в Title Case */
export function toTitleCase(text: string): string {
  return text
    .toLowerCase()
    .split(' ')
    .map(word => capitalize(word))
    .join(' ');
}

/** Удаление HTML-тегов */
export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '');
}

/** Извлечение текста из HTML */
export function extractText(html: string, maxLength?: number): string {
  const text = stripHtml(html).replace(/\s+/g, ' ').trim();
  return maxLength ? truncate(text, maxLength) : text;
}

/** Подсчёт слов */
export function countWords(text: string): number {
  const cleanText = stripHtml(text).trim();
  if (!cleanText) return 0;
  return cleanText.split(/\s+/).length;
}

/** Подсчёт символов */
export function countChars(text: string, includeSpaces: boolean = true): number {
  const cleanText = stripHtml(text);
  return includeSpaces ? cleanText.length : cleanText.replace(/\s/g, '').length;
}

/** Генерация инициалов */
export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(part => part.charAt(0).toUpperCase())
    .slice(0, 2)
    .join('');
}

/** Маскирование email */
export function maskEmail(email: string): string {
  const [local, domain] = email.split('@');
  if (!domain) return email;
  const maskedLocal = local.length > 2
    ? local.slice(0, 2) + '*'.repeat(local.length - 2)
    : local;
  return `${maskedLocal}@${domain}`;
}

/** Маскирование телефона */
export function maskPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 4) return phone;
  return '*'.repeat(digits.length - 4) + digits.slice(-4);
}

/** Экранирование HTML */
export function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}

/** Генерация цвета из строки */
export function stringToColor(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = hash % 360;
  return `hsl(${hue}, 70%, 50%)`;
}

/** Проверка на пустую строку */
export function isEmpty(text: string | null | undefined): boolean {
  return !text || text.trim().length === 0;
}

/** Нормализация пробелов */
export function normalizeSpaces(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}

/** Разбиение текста на строки */
export function splitLines(text: string): string[] {
  return text.split(/\r?\n/).filter(line => line.trim().length > 0);
}

/** Выделение совпадений в тексте */
export function highlightMatch(text: string, query: string): string {
  if (!query) return text;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  return text.replace(regex, '<mark>$1</mark>');
}