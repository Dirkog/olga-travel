import type { Language } from '@/types';

// ═══════════════════════════════════════════
// КОНФИГУРАЦИЯ ПРИЛОЖЕНИЯ
// ═══════════════════════════════════════════

export const APP_CONFIG = {
  // Основная информация
  name: 'Города и Реки',
  nameEn: 'Cities and Rivers',
  description: 'Премиальный туристический портал Ольги Монаенковой',
  version: '1.0.0',
  author: 'OWL',

  // URL
  url: process.env.NEXT_PUBLIC_APP_URL || 'https://gorodareki.ru',
  apiUrl: process.env.NEXT_PUBLIC_API_URL || '/api',

  // Языки
  languages: ['ru', 'en', 'zh', 'de'] as Language[],
  defaultLanguage: 'ru' as Language,

  // Локализация
  locales: {
    ru: { name: 'Русский', flag: '🇷🇺', dir: 'ltr' },
    en: { name: 'English', flag: '🇬🇧', dir: 'ltr' },
    zh: { name: '中文', flag: '🇨🇳', dir: 'ltr' },
    de: { name: 'Deutsch', flag: '🇩🇪', dir: 'ltr' },
  },

  // Пагинация
  pagination: {
    defaultLimit: 12,
    maxLimit: 100,
    toursPerPage: 12,
    articlesPerPage: 9,
    mediaPerPage: 24,
  },

  // Файлы
  upload: {
    maxFileSize: 10 * 1024 * 1024, // 10MB
    allowedImageTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
    allowedVideoTypes: ['video/mp4', 'video/webm'],
    allowedDocumentTypes: ['application/pdf'],
    maxImagesPerTour: 20,
    maxImagesPerArticle: 30,
  },

  // Кэширование
  cache: {
    revalidate: 60, // секунды
    staleWhileRevalidate: 300,
  },

  // Аналитика
  analytics: {
    gaId: process.env.NEXT_PUBLIC_GA_ID || '',
    ymId: process.env.NEXT_PUBLIC_YM_ID || '',
    baiduId: process.env.NEXT_PUBLIC_BAIDU_ID || '',
  },

  // AI
  ai: {
    provider: (process.env.AI_PROVIDER || 'openai') as 'openai' | 'nvidia',
    model: process.env.AI_MODEL || 'gpt-4o',
    maxTokens: 4096,
    temperature: 0.7,
  },

  // Email
  email: {
    from: process.env.EMAIL_FROM || 'noreply@gorodareki.ru',
    adminEmail: process.env.ADMIN_EMAIL || 'olga@gorodareki.ru',
  },

  // Telegram
  telegram: {
    botToken: process.env.TELEGRAM_BOT_TOKEN || '',
    chatId: process.env.TELEGRAM_CHAT_ID || '',
  },

  // Supabase
  supabase: {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
  },

  // Cloudinary
  cloudinary: {
    cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || '',
    apiKey: process.env.CLOUDINARY_API_KEY || '',
  },

  // Безопасность
  security: {
    maxLoginAttempts: 5,
    lockoutDuration: 15 * 60 * 1000, // 15 минут
    sessionDuration: 24 * 60 * 60 * 1000, // 24 часа
    passwordMinLength: 8,
  },

  // Медиа
  media: {
    placeholderImage: '/images/placeholders/ui/empty-state.svg',
    placeholderAvatar: '/images/placeholders/ui/avatar-placeholder.svg',
    placeholderTour: '/images/placeholders/cards/tour-placeholder-1.webp',
    placeholderArticle: '/images/placeholders/cards/article-placeholder-1.webp',
  },

  // Соцсети
  socials: {
    whatsapp: '',
    telegram: '',
    vk: '',
    instagram: '',
    facebook: '',
  },

  // Валюты
  currencies: {
    default: 'RUB',
    supported: ['RUB', 'USD', 'EUR', 'CNY'],
  },

  // Страны (популярные направления)
  popularCountries: [
    'thailand',
    'maldives',
    'uae',
    'turkey',
    'egypt',
    'bali',
    'vietnam',
    'sri-lanka',
    'mexico',
    'dominican-republic',
    'cuba',
    'seychelles',
    'mauritius',
    'tanzania',
    'jordan',
  ],

  // Типы туров
  tourTypes: [
    { key: 'BEACH', icon: '🏖️' },
    { key: 'EXCURSION', icon: '🗺️' },
    { key: 'ACTIVE', icon: '🏔️' },
    { key: 'CRUISE', icon: '🚢' },
    { key: 'WEDDING', icon: '💍' },
    { key: 'FAMILY', icon: '👨‍👩‍👧‍👦' },
    { key: 'ROMANTIC', icon: '💕' },
    { key: 'VIP', icon: '👑' },
  ],

  // Категории статей
  articleCategories: [
    { key: 'NEWS', icon: '📰' },
    { key: 'STORIES', icon: '📖' },
    { key: 'TIPS', icon: '💡' },
    { key: 'GUIDES', icon: '🗺️' },
    { key: 'LIFEHACKS', icon: '🔧' },
  ],

  // Уровни сложности
  difficultyLevels: [
    { level: 1, label: 'Очень легко' },
    { level: 2, label: 'Легко' },
    { level: 3, label: 'Средне' },
    { level: 4, label: 'Сложно' },
    { level: 5, label: 'Очень сложно' },
  ],

  // Время чтения
  readingTime: {
    wordsPerMinute: 200,
  },

  // Форматы дат
  dateFormat: {
    ru: 'DD MMMM YYYY',
    en: 'MMMM DD, YYYY',
    zh: 'YYYY年MM月DD日',
    de: 'DD. MMMM YYYY',
  },

  // Форматы валют
  currencyFormat: {
    RUB: { symbol: '₽', position: 'after' },
    USD: { symbol: '$', position: 'before' },
    EUR: { symbol: '€', position: 'before' },
    CNY: { symbol: '¥', position: 'before' },
  },

  // SEO
  seo: {
    titleSeparator: ' | ',
    maxTitleLength: 60,
    maxDescriptionLength: 160,
    ogImageWidth: 1200,
    ogImageHeight: 630,
  },

  // Мета-данные
  meta: {
    keywords: [
      'туры',
      'путешествия',
      'отдых',
      'турагент',
      'индивидуальные туры',
      'тёплые страны',
      'пляжный отдых',
      'экскурсионные туры',
    ],
  },
} as const;

export default APP_CONFIG;