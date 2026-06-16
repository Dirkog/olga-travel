// ═══════════════════════════════════════════
// ОБЩИЕ ТИПЫ ПРОЕКТА
// ═══════════════════════════════════════════

/** Мультиязычный контент */
export type MultilingualContent = {
  ru: string;
  en: string;
  zh: string;
  de: string;
};

/** Частичный мультиязычный контент */
export type PartialMultilingual = Partial<MultilingualContent>;

/** Статус контента */
export type ContentStatus = 'DRAFT' | 'PUBLISHED' | 'SCHEDULED' | 'ARCHIVED';

/** Язык интерфейса */
export type Language = 'ru' | 'en' | 'zh' | 'de';

/** Направление */
export type Direction = 'ltr' | 'rtl';

// ═══════════════════════════════════════════
// ТИПЫ ДАННЫХ
// ═══════════════════════════════════════════

/** Пользователь */
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'ADMIN' | 'EDITOR';
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

/** Тур */
export interface Tour {
  id: string;
  slug: string;
  title: MultilingualContent;
  subtitle?: MultilingualContent;
  description: MultilingualContent;
  excerpt?: MultilingualContent;
  country: string;
  city?: string;
  type: TourType[];
  startDate?: Date;
  endDate?: Date;
  duration: number;
  price: number;
  oldPrice?: number;
  currency: string;
  included: MultilingualContent;
  excluded?: MultilingualContent;
  program?: TourProgramDay[];
  whatToTake?: MultilingualContent;
  difficulty: number;
  groupType: 'GROUP' | 'INDIVIDUAL' | 'BOTH';
  maxPeople?: number;
  images: string[];
  video?: string;
  rating: number;
  reviewsCount: number;
  isHot: boolean;
  isNew: boolean;
  isPremium: boolean;
  isBestSeller: boolean;
  templateId?: string;
  status: ContentStatus;
  views: number;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

/** Тип тура */
export type TourType = 'BEACH' | 'EXCURSION' | 'ACTIVE' | 'CRUISE' | 'WEDDING' | 'FAMILY' | 'ROMANTIC' | 'VIP';

/** День программы тура */
export interface TourProgramDay {
  day: number;
  title: MultilingualContent;
  description: MultilingualContent;
}

/** Статья */
export interface Article {
  id: string;
  slug: string;
  title: MultilingualContent;
  subtitle?: MultilingualContent;
  excerpt?: MultilingualContent;
  content: MultilingualContent;
  coverImage?: string;
  category: ArticleCategory;
  tags: string[];
  templateId?: string;
  authorId: string;
  author?: User;
  status: ContentStatus;
  publishedAt?: Date;
  scheduledAt?: Date;
  views: number;
  readTime?: number;
  allowComments: boolean;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/** Категория статьи */
export type ArticleCategory = 'NEWS' | 'STORIES' | 'TIPS' | 'GUIDES' | 'LIFEHACKS';

/** Страница */
export interface Page {
  id: string;
  slug: string;
  title: MultilingualContent;
  content: PageBlock[];
  templateId?: string;
  isSystem: boolean;
  status: ContentStatus;
  views: number;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

/** Блок страницы */
export interface PageBlock {
  id: string;
  type: BlockType;
  config: Record<string, unknown>;
  content: Record<string, unknown>;
  order: number;
}

/** Тип блока */
export type BlockType =
  | 'text'
  | 'heading'
  | 'paragraph'
  | 'image'
  | 'gallery'
  | 'slider'
  | 'video'
  | 'quote'
  | 'divider'
  | 'button'
  | 'cta'
  | 'form'
  | 'map'
  | 'tours'
  | 'articles'
  | 'testimonials'
  | 'stats'
  | 'features'
  | 'team'
  | 'pricing'
  | 'faq'
  | 'contact'
  | 'newsletter'
  | 'countdown'
  | 'comparison'
  | 'timeline'
  | 'custom';

/** Шаблон */
export interface Template {
  id: string;
  name: string;
  slug: string;
  type: TemplateType;
  description?: string;
  thumbnail?: string;
  config: TemplateConfig;
  styles: Record<string, string>;
  isDefault: boolean;
  isCustom: boolean;
  parentId?: string;
  createdAt: Date;
  updatedAt: Date;
}

/** Тип шаблона */
export type TemplateType = 'PAGE' | 'ARTICLE' | 'TOUR_CARD' | 'HERO';

/** Конфигурация шаблона */
export interface TemplateConfig {
  colors?: {
    primary?: string;
    secondary?: string;
    accent?: string;
    background?: string;
    text?: string;
  };
  fonts?: {
    heading?: string;
    body?: string;
  };
  borderRadius?: string;
  sectionSpacing?: string;
  [key: string]: unknown;
}

/** SEO */
export interface Seo {
  id: string;
  metaTitle: MultilingualContent;
  metaDescription: MultilingualContent;
  keywords?: MultilingualContent;
  ogImage?: string;
  ogType?: string;
  canonical?: string;
  noIndex: boolean;
}

/** Заявка */
export interface Booking {
  id: string;
  name: string;
  phone: string;
  email?: string;
  contactMethod: string;
  country?: string;
  dates?: string;
  people?: number;
  budget?: string;
  comment?: string;
  tourId?: string;
  tour?: Tour;
  status: BookingStatus;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

/** Статус заявки */
export type BookingStatus = 'NEW' | 'IN_PROGRESS' | 'COMPLETED' | 'ARCHIVED';

/** Отзыв */
export interface Review {
  id: string;
  name: string;
  text: string;
  rating: number;
  photo?: string;
  tourId?: string;
  isApproved: boolean;
  isManual: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/** Медиа */
export interface Media {
  id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  width?: number;
  height?: number;
  url: string;
  thumbnail?: string;
  alt?: MultilingualContent;
  folder: string;
  uploadedBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

/** Настройки сайта */
export interface SiteSettings {
  id: string;
  siteName: MultilingualContent;
  description: MultilingualContent;
  logo?: string;
  logoWhite?: string;
  favicon?: string;
  defaultTemplateId?: string;
  contacts: SiteContacts;
  seo: SiteSeo;
  languages: Language[];
  defaultLanguage: Language;
  notifications: SiteNotifications;
  security: SiteSecurity;
  analytics: SiteAnalytics;
  updatedAt: Date;
}

/** Контакты */
export interface SiteContacts {
  phone: string;
  email: string;
  socials: Record<string, string>;
  address: string;
  workingHours: MultilingualContent;
}

/** SEO настройки */
export interface SiteSeo {
  globalTitle: MultilingualContent;
  globalDescription: MultilingualContent;
  gaId: string;
  ymId: string;
  baiduId: string;
}

/** Уведомления */
export interface SiteNotifications {
  email: string;
  telegramBot: string;
  telegramChatId: string;
}

/** Безопасность */
export interface SiteSecurity {
  maxLoginAttempts: number;
  lockoutDuration: number;
  sessionDuration: number;
}

/** Аналитика */
export interface SiteAnalytics {
  enableTracking: boolean;
  respectDnt: boolean;
}

// ═══════════════════════════════════════════
// API ТИПЫ
// ═══════════════════════════════════════════

/** Ответ API */
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

/** Пагинация */
export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

/** Пагинированный ответ */
export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

/** Фильтры туров */
export interface TourFilters {
  country?: string;
  type?: TourType[];
  minPrice?: number;
  maxPrice?: number;
  minDuration?: number;
  maxDuration?: number;
  difficulty?: number;
  groupType?: 'GROUP' | 'INDIVIDUAL' | 'BOTH';
  isHot?: boolean;
  isNew?: boolean;
  isPremium?: boolean;
  search?: string;
  startDate?: string;
  endDate?: string;
}

/** Фильтры статей */
export interface ArticleFilters {
  category?: ArticleCategory;
  tags?: string[];
  search?: string;
  featured?: boolean;
}

// ═══════════════════════════════════════════
// КОМПОНЕНТЫ ТИПЫ
// ═══════════════════════════════════════════

/** Пропсы с  children */
export interface WithChildren {
  children: React.ReactNode;
}

/** Пропсы с className */
export interface WithClassName {
  className?: string;
}

/** Пропсы с id */
export interface WithId {
  id: string;
}

/** Пропсы с onClick */
export interface WithOnClick {
  onClick?: () => void;
}

/** Вариант кнопки */
export type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost' | 'link';

/** Размер компонента */
export type ComponentSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/** Позиция */
export type Position = 'top' | 'bottom' | 'left' | 'right' | 'center';

/** Устройство */
export type Device = 'mobile' | 'tablet' | 'desktop' | 'wide';

/** Breakpoint */
export type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';

// ═══════════════════════════════════════════
// AI ТИПЫ
// ═══════════════════════════════════════════

/** Сообщение чата */
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
}

/** История чата */
export interface ChatHistory {
  id: string;
  messages: ChatMessage[];
  createdAt: Date;
  updatedAt: Date;
}

/** Рекомендация */
export interface Recommendation {
  id: string;
  type: 'tour' | 'article';
  title: MultilingualContent;
  description?: MultilingualContent;
  image?: string;
  url: string;
  score: number;
}

/** AI генерация запрос */
export interface AIGenerateRequest {
  type: 'seo' | 'description' | 'program' | 'title' | 'tags';
  content: string;
  language: Language;
  context?: Record<string, unknown>;
}

/** AI генерация ответ */
export interface AIGenerateResponse {
  result: string;
  tokensUsed: number;
  model: string;
}

// ═══════════════════════════════════════════
// АНАЛИТИКА ТИПЫ
// ═══════════════════════════════════════════

/** Событие аналитики */
export interface AnalyticsEvent {
  id: string;
  type: string;
  sessionId?: string;
  userId?: string;
  path?: string;
  referrer?: string;
  userAgent?: string;
  ip?: string;
  country?: string;
  city?: string;
  device?: string;
  browser?: string;
  os?: string;
  meta?: Record<string, unknown>;
  createdAt: Date;
}

/** A/B тест */
export interface ABTest {
  id: string;
  name: string;
  slug: string;
  description?: string;
  status: 'DRAFT' | 'RUNNING' | 'PAUSED' | 'COMPLETED';
  startDate?: Date;
  endDate?: Date;
  variants: ABTestVariant[];
  createdAt: Date;
  updatedAt: Date;
}

/** Вариант A/B теста */
export interface ABTestVariant {
  id: string;
  testId: string;
  name: string;
  key: string;
  weight: number;
  config: Record<string, unknown>;
  impressions: number;
  conversions: number;
  createdAt: Date;
}

// ═══════════════════════════════════════════
// ФОРМЫ ТИПЫ
// ═══════════════════════════════════════════

/** Поле формы */
export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'number' | 'textarea' | 'select' | 'checkbox' | 'radio' | 'date' | 'file';
  placeholder?: string;
  required?: boolean;
  options?: { label: string; value: string }[];
  validation?: {
    minLength?: number;
    maxLength?: number;
    pattern?: string;
    message?: string;
  };
}

/** Состояние формы */
export interface FormState {
  values: Record<string, unknown>;
  errors: Record<string, string>;
  touched: Record<string, boolean>;
  isSubmitting: boolean;
  isValid: boolean;
}

// ═══════════════════════════════════════════
// НАВИГАЦИЯ ТИПЫ
// ═══════════════════════════════════════════

/** Элемент меню */
export interface MenuItem {
  id: string;
  label: MultilingualContent;
  href: string;
  icon?: string;
  children?: MenuItem[];
  isExternal?: boolean;
  isDisabled?: boolean;
}

/** Хлебные крошки */
export interface Breadcrumb {
  label: string;
  href?: string;
  isCurrent?: boolean;
}

// ═══════════════════════════════════════════
// МЕДИА ТИПЫ
// ═══════════════════════════════════════════

/** Изображение */
export interface ImageData {
  src: string;
  alt: MultilingualContent;
  width?: number;
  height?: number;
  blurDataUrl?: string;
}

/** Видео */
export interface VideoData {
  src: string;
  poster?: string;
  autoplay?: boolean;
  loop?: boolean;
  muted?: boolean;
  controls?: boolean;
}

/** Файл */
export interface FileData {
  name: string;
  size: number;
  type: string;
  url: string;
  uploadedAt: Date;
}

// ═══════════════════════════════════════════
// ПОИСК ТИПЫ
// ═══════════════════════════════════════════

/** Результат поиска */
export interface SearchResult {
  id: string;
  type: 'tour' | 'article' | 'page';
  title: MultilingualContent;
  excerpt?: MultilingualContent;
  image?: string;
  url: string;
  score: number;
}

/** Параметры поиска */
export interface SearchParams {
  query: string;
  type?: 'all' | 'tours' | 'articles' | 'pages';
  language?: Language;
  limit?: number;
  offset?: number;
}

// ═══════════════════════════════════════════
// ПОДПИСКА ТИПЫ
// ═══════════════════════════════════════════

/** Email подписчик */
export interface Subscriber {
  id: string;
  email: string;
  name?: string;
  language: Language;
  isActive: boolean;
  subscribedAt: Date;
  unsubscribedAt?: Date;
}

/** Email шаблон */
export interface EmailTemplate {
  id: string;
  name: string;
  subject: MultilingualContent;
  body: MultilingualContent;
  variables: string[];
}

// ═══════════════════════════════════════════
// УТИЛИТНЫЕ ТИПЫ
// ═══════════════════════════════════════════

/** Обязательные поля */
export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;

/** Опциональные поля */
export type OptionalFields<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/** Глубоко опциональный */
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

/** Только для чтения */
export type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P];
};

/** Извлечь тип элемента массива */
export type ArrayElement<T> = T extends readonly (infer U)[] ? U : never;

/** Извлечь тип возвращаемого значения */
export type ReturnType<T> = T extends (...args: never[]) => infer R ? R : never;

/** Извлечь тип промиса */
export type Awaited<T> = T extends Promise<infer U> ? U : T;

/** Строгий тип объекта */
export type StrictObject<T> = {
  [K in keyof T]: T[K];
};

/** Исключить null и undefined */
export type NonNull<T> = T extends null | undefined ? never : T;

/** Объединить типы */
export type Merge<T, U> = Omit<T, keyof U> & U;

/** Условный тип */
export type If<T extends boolean, True, False> = T extends true ? True : False;