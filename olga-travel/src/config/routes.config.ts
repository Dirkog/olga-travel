// ═══════════════════════════════════════════
// КОНФИГУРАЦИЯ МАРШРУТОВ
// ═══════════════════════════════════════════

export const ROUTES = {
  // Публичные страницы
  home: '/',
  tours: '/tours',
  tour: (slug: string) => `/tours/${slug}`,
  blog: '/blog',
  article: (slug: string) => `/blog/${slug}`,
  about: '/about',
  contacts: '/contacts',
  custom: (slug: string) => `/${slug}`,

  // Поиск
  search: '/search',

  // Админ-панель
  admin: {
    base: '/admin',
    login: '/admin/login',
    dashboard: '/admin/dashboard',
    reports: '/admin/dashboard/reports',

    // Туры
    tours: '/admin/tours',
    newTour: '/admin/tours/new',
    editTour: (id: string) => `/admin/tours/${id}`,
    tourTemplate: (id: string) => `/admin/tours/${id}/template`,
    tourMedia: (id: string) => `/admin/tours/${id}/media`,
    tourSeo: (id: string) => `/admin/tours/${id}/seo`,
    tourTranslations: (id: string) => `/admin/tours/${id}/translations`,
    tourPreview: (id: string) => `/admin/tours/${id}/preview`,
    tourAnalytics: (id: string) => `/admin/tours/${id}/analytics`,

    // Статьи
    articles: '/admin/articles',
    newArticle: '/admin/articles/new',
    editArticle: (id: string) => `/admin/articles/${id}`,
    articleTemplate: (id: string) => `/admin/articles/${id}/template`,
    articleMedia: (id: string) => `/admin/articles/${id}/media`,
    articleSeo: (id: string) => `/admin/articles/${id}/seo`,
    articleTranslations: (id: string) => `/admin/articles/${id}/translations`,
    articleSchedule: (id: string) => `/admin/articles/${id}/schedule`,
    articlePreview: (id: string) => `/admin/articles/${id}/preview`,

    // Страницы
    pages: '/admin/pages',
    newPage: '/admin/pages/new',
    editPage: (id: string) => `/admin/pages/${id}`,
    pageBuilder: (id: string) => `/admin/pages/${id}/builder`,
    pageTemplate: (id: string) => `/admin/pages/${id}/template`,
    pageSeo: (id: string) => `/admin/pages/${id}/seo`,
    pagePreview: (id: string) => `/admin/pages/${id}/preview`,

    // Шаблоны
    templates: '/admin/templates',
    newTemplate: '/admin/templates/new',
    editTemplate: (id: string) => `/admin/templates/${id}`,
    templateEditor: (id: string) => `/admin/templates/${id}/editor`,
    templateColors: (id: string) => `/admin/templates/${id}/colors`,
    templateTypography: (id: string) => `/admin/templates/${id}/typography`,
    templateSpacing: (id: string) => `/admin/templates/${id}/spacing`,
    templateAnimations: (id: string) => `/admin/templates/${id}/animations`,
    templateComponents: (id: string) => `/admin/templates/${id}/components`,
    templatePreview: (id: string) => `/admin/templates/${id}/preview`,
    templateVersions: (id: string) => `/admin/templates/${id}/versions`,

    // Блоки
    blocks: '/admin/blocks',
    newBlock: '/admin/blocks/new',
    editBlock: (id: string) => `/admin/blocks/${id}`,

    // Медиа
    media: '/admin/media',
    mediaUpload: '/admin/media/upload',
    editMedia: (id: string) => `/admin/media/${id}`,

    // Заявки
    bookings: '/admin/bookings',
    bookingDetail: (id: string) => `/admin/bookings/${id}`,

    // Отзывы
    reviews: '/admin/reviews',

    // Аналитика
    analytics: '/admin/analytics',
    analyticsTraffic: '/admin/analytics/traffic',
    analyticsBehavior: '/admin/analytics/behavior',
    analyticsConversions: '/admin/analytics/conversions',
    abTests: '/admin/analytics/ab-tests',
    newABTest: '/admin/analytics/ab-tests/new',
    abTestDetail: (id: string) => `/admin/analytics/ab-tests/${id}`,

    // Настройки
    settings: '/admin/settings',
    settingsSeo: '/admin/settings/seo',
    settingsContacts: '/admin/settings/contacts',
    settingsNotifications: '/admin/settings/notifications',
    settingsLanguages: '/admin/settings/languages',
    settingsIntegrations: '/admin/settings/integrations',
    settingsSecurity: '/admin/settings/security',
    settingsBackup: '/admin/settings/backup',

    // Аккаунт
    account: '/admin/account',

    // Помощь
    help: '/admin/help',
  },

  // API
  api: {
    // Авторизация
    auth: {
      login: '/api/auth/login',
      logout: '/api/auth/logout',
      refresh: '/api/auth/refresh',
      session: '/api/auth/session',
      setup2fa: '/api/auth/setup-2fa',
    },

    // Туры
    tours: '/api/tours',
    tour: (id: string) => `/api/tours/${id}`,
    tourPublish: (id: string) => `/api/tours/${id}/publish`,
    tourArchive: (id: string) => `/api/tours/${id}/archive`,
    tourDuplicate: (id: string) => `/api/tours/${id}/duplicate`,
    tourPreview: (id: string) => `/api/tours/${id}/preview`,
    tourStats: (id: string) => `/api/tours/${id}/stats`,

    // Статьи
    articles: '/api/articles',
    article: (id: string) => `/api/articles/${id}`,
    articlePublish: (id: string) => `/api/articles/${id}/publish`,
    articleSchedule: (id: string) => `/api/articles/${id}/schedule`,
    articleArchive: (id: string) => `/api/articles/${id}/archive`,
    articleDuplicate: (id: string) => `/api/articles/${id}/duplicate`,
    articlePreview: (id: string) => `/api/articles/${id}/preview`,
    articleStats: (id: string) => `/api/articles/${id}/stats`,

    // Страницы
    pages: '/api/pages',
    page: (id: string) => `/api/pages/${id}`,
    pagePublish: (id: string) => `/api/pages/${id}/publish`,
    pageDuplicate: (id: string) => `/api/pages/${id}/duplicate`,
    pageBlocks: (id: string) => `/api/pages/${id}/blocks`,
    pageBlocksReorder: (id: string) => `/api/pages/${id}/blocks/reorder`,

    // Шаблоны
    templates: '/api/templates',
    template: (id: string) => `/api/templates/${id}`,
    templateDuplicate: (id: string) => `/api/templates/${id}/duplicate`,
    templateSetDefault: (id: string) => `/api/templates/${id}/set-default`,
    templatePreview: (id: string) => `/api/templates/${id}/preview`,
    templateVersions: (id: string) => `/api/templates/${id}/versions`,
    templateVersion: (id: string, versionId: string) => `/api/templates/${id}/versions/${versionId}`,
    templateRollback: (id: string) => `/api/templates/${id}/versions/rollback`,

    // Блоки
    blocks: '/api/blocks',
    blockRender: (type: string) => `/api/blocks/${type}/render`,

    // Заявки
    bookings: '/api/bookings',
    booking: (id: string) => `/api/bookings/${id}`,
    bookingStatus: (id: string) => `/api/bookings/${id}/status`,
    bookingExport: (id: string) => `/api/bookings/${id}/export`,

    // Отзывы
    reviews: '/api/reviews',
    review: (id: string) => `/api/reviews/${id}`,
    reviewApprove: (id: string) => `/api/reviews/${id}/approve`,
    reviewReject: (id: string) => `/api/reviews/${id}/reject`,

    // Медиа
    media: '/api/media',
    mediaUpload: '/api/media',
    mediaOptimize: '/api/media/optimize',
    mediaItem: (id: string) => `/api/media/${id}`,

    // Настройки
    settings: '/api/settings',
    settingsSeo: '/api/settings/seo',
    settingsContacts: '/api/settings/contacts',
    settingsNotifications: '/api/settings/notifications',
    settingsLanguages: '/api/settings/languages',
    settingsTranslations: '/api/settings/languages/translations',
    settingsTranslation: (key: string) => `/api/settings/languages/translations/${key}`,

    // AI
    aiChat: '/api/ai/chat',
    aiChatHistory: '/api/ai/chat/history',
    aiTranslate: '/api/ai/translate',
    aiGenerateSeo: '/api/ai/generate/seo',
    aiGenerateDescription: '/api/ai/generate/description',
    aiGenerateProgram: '/api/ai/generate/program',
    aiGenerateTitle: '/api/ai/generate/title',
    aiGenerateTags: '/api/ai/generate/tags',
    aiRecommendations: '/api/ai/recommendations',
    aiSimilar: '/api/ai/recommendations/similar',

    // Аналитика
    analyticsOverview: '/api/analytics/overview',
    analyticsTraffic: '/api/analytics/traffic',
    analyticsConversions: '/api/analytics/conversions',
    analyticsPopular: '/api/analytics/popular',
    analyticsEvents: '/api/analytics/events',
    analyticsABTests: '/api/analytics/ab-tests',
    analyticsABTestResults: (testId: string) => `/api/analytics/ab-tests/${testId}/results`,

    // Sitemap
    sitemap: '/api/sitemap',

    // Webhooks
    webhooksTelegram: '/api/webhooks/telegram',
    webhooksCloudinary: '/api/webhooks/cloudinary',
  },
} as const;

export default ROUTES;