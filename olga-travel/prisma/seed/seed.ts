import { PrismaClient, Prisma, TemplateType, Category, TourType, Status } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

// ═══════════════════════════════════════════
// СИДИРОВАНИЕ — ЗАПУСК
// ═══════════════════════════════════════════

async function main() {
  console.log('🌱 Начинаю сидирование базы данных...');

  await seedUsers();
  await seedTemplates();
  await seedSiteSettings();
  await seedTranslations();
  await seedPages();

  console.log('✅ Сидирование завершено!');
}

// ═══════════════════════════════════════════
// ПОЛЬЗОВАТЕЛИ
// ═══════════════════════════════════════════

async function seedUsers() {
  console.log('👤 Создаю пользователя Ольгу...');

  const passwordHash = await bcrypt.hash('changeme-immediately', 12);

  await prisma.user.upsert({
    where: { email: 'olga@gorodareki.ru' },
    update: {},
    create: {
      email: 'olga@gorodareki.ru',
      passwordHash,
      name: 'Ольга Монаенкова',
      role: 'ADMIN',
    },
  });

  console.log('  ✅ Ольга создана (email: olga@gorodareki.ru, пароль: changeme-immediately)');
}

// ═══════════════════════════════════════════
// ШАБЛОНЫ (16+ стартовых)
// ═══════════════════════════════════════════

async function seedTemplates() {
  console.log('🎨 Создаю стартовые шаблоны...');

  const templates: Prisma.TemplateCreateInput[] = [
    // ── Шаблоны страниц (6) ──
    {
      name: 'Океанская волна',
      slug: 'ocean-wave',
      type: TemplateType.PAGE,
      description: 'Плавные волнообразные секции, голубые градиенты, фото в круглых рамках',
      thumbnail: '/images/templates/page-templates/ocean-wave-preview.png',
      config: {
        colors: {
          primary: '#0B3D4C',
          secondary: '#2A9D8F',
          accent: '#8AC9D7',
          background: '#F0F8FA',
          text: '#2A2A2A',
        },
        fonts: {
          heading: 'Playfair Display',
          body: 'Inter',
        },
        borderRadius: '1.5rem',
        sectionSpacing: '6rem',
        photoShape: 'circle',
        waveDivider: true,
      },
      styles: {
        '--template-primary': '#0B3D4C',
        '--template-secondary': '#2A9D8F',
        '--template-accent': '#8AC9D7',
        '--template-bg': '#F0F8FA',
        '--template-radius': '1.5rem',
      },
      isDefault: true,
    },
    {
      name: 'Золотой закат',
      slug: 'golden-sunset',
      type: TemplateType.PAGE,
      description: 'Тёплые оранжево-золотые тона, диагональные линии, эффект свечения',
      thumbnail: '/images/templates/page-templates/golden-sunset-preview.png',
      config: {
        colors: {
          primary: '#F4A261',
          secondary: '#E76F51',
          accent: '#D4722A',
          background: '#FFFBF5',
          text: '#2A2A2A',
        },
        fonts: {
          heading: 'Playfair Display',
          body: 'Inter',
        },
        borderRadius: '1rem',
        sectionSpacing: '5rem',
        diagonalLines: true,
        glowEffect: true,
      },
      styles: {
        '--template-primary': '#F4A261',
        '--template-secondary': '#E76F51',
        '--template-accent': '#D4722A',
        '--template-bg': '#FFFBF5',
        '--template-radius': '1rem',
      },
    },
    {
      name: 'Минималист',
      slug: 'minimalist',
      type: TemplateType.PAGE,
      description: 'Чистый белый фон, тонкие линии, много воздуха, чёрно-белые фото с акцентами',
      thumbnail: '/images/templates/page-templates/minimalist-preview.png',
      config: {
        colors: {
          primary: '#2A2A2A',
          secondary: '#6B6B6B',
          accent: '#0B3D4C',
          background: '#FFFFFF',
          text: '#2A2A2A',
        },
        fonts: {
          heading: 'Inter',
          body: 'Inter',
        },
        borderRadius: '0.5rem',
        sectionSpacing: '7rem',
        minimal: true,
        bwPhotos: true,
      },
      styles: {
        '--template-primary': '#2A2A2A',
        '--template-secondary': '#6B6B6B',
        '--template-accent': '#0B3D4C',
        '--template-bg': '#FFFFFF',
        '--template-radius': '0.5rem',
      },
    },
    {
      name: 'Тропический рай',
      slug: 'tropic-paradise',
      type: TemplateType.PAGE,
      description: 'Насыщенные зелёные и бирюзовые, листья-паттерны, яркие фото',
      thumbnail: '/images/templates/page-templates/tropic-paradise-preview.png',
      config: {
        colors: {
          primary: '#2A9D8F',
          secondary: '#0B5D54',
          accent: '#4FAEC3',
          background: '#F0FAF8',
          text: '#2A2A2A',
        },
        fonts: {
          heading: 'Playfair Display',
          body: 'Inter',
        },
        borderRadius: '2rem',
        sectionSpacing: '5rem',
        leafPattern: true,
        vibrantPhotos: true,
      },
      styles: {
        '--template-primary': '#2A9D8F',
        '--template-secondary': '#0B5D54',
        '--template-accent': '#4FAEC3',
        '--template-bg': '#F0FAF8',
        '--template-radius': '2rem',
      },
    },
    {
      name: 'Ночное приключение',
      slug: 'night-adventure',
      type: TemplateType.PAGE,
      description: 'Тёмный фон, неоновые акценты, звёздное небо, загадочность',
      thumbnail: '/images/templates/page-templates/night-adventure-preview.png',
      config: {
        colors: {
          primary: '#1A1A2E',
          secondary: '#16213E',
          accent: '#E76F51',
          background: '#0F0F23',
          text: '#E8E8E8',
        },
        fonts: {
          heading: 'Playfair Display',
          body: 'Inter',
        },
        borderRadius: '1rem',
        sectionSpacing: '6rem',
        darkMode: true,
        neonAccents: true,
        starBackground: true,
      },
      styles: {
        '--template-primary': '#1A1A2E',
        '--template-secondary': '#16213E',
        '--template-accent': '#E76F51',
        '--template-bg': '#0F0F23',
        '--template-radius': '1rem',
      },
    },
    {
      name: 'Классический люкс',
      slug: 'classic-lux',
      type: TemplateType.PAGE,
      description: 'Чёрно-золотая гамма, мраморные текстуры, serif-шрифты',
      thumbnail: '/images/templates/page-templates/classic-lux-preview.png',
      config: {
        colors: {
          primary: '#1A1A1A',
          secondary: '#B8860B',
          accent: '#DAA520',
          background: '#FAFAFA',
          text: '#1A1A1A',
        },
        fonts: {
          heading: 'Playfair Display',
          body: 'Cormorant Garamond',
        },
        borderRadius: '0.25rem',
        sectionSpacing: '6rem',
        marbleTexture: true,
        goldAccents: true,
      },
      styles: {
        '--template-primary': '#1A1A1A',
        '--template-secondary': '#B8860B',
        '--template-accent': '#DAA520',
        '--template-bg': '#FAFAFA',
        '--template-radius': '0.25rem',
      },
    },

    // ── Шаблоны статей (5) ──
    {
      name: 'Журнальный разворот',
      slug: 'magazine-spread',
      type: TemplateType.ARTICLE,
      description: 'Фото на всю ширину, текст в колонках, pull-quotes',
      thumbnail: '/images/templates/article-templates/magazine-spread-preview.png',
      config: {
        layout: 'magazine',
        heroFullWidth: true,
        textColumns: 2,
        pullQuotes: true,
        dropCap: true,
      },
      styles: {},
    },
    {
      name: 'Фото-история',
      slug: 'photo-story',
      type: TemplateType.ARTICLE,
      description: 'Галерея в стиле Instagram, минимум текста, максимум визуала',
      thumbnail: '/images/templates/article-templates/photo-story-preview.png',
      config: {
        layout: 'photo-story',
        galleryStyle: 'instagram',
        textMinimal: true,
        imageDominant: true,
      },
      styles: {},
    },
    {
      name: 'Путевой дневник',
      slug: 'travel-diary',
      type: TemplateType.ARTICLE,
      description: 'Хронологическая лента, даты, карта маршрута',
      thumbnail: '/images/templates/article-templates/travel-diary-preview.png',
      config: {
        layout: 'diary',
        timeline: true,
        showDates: true,
        routeMap: true,
      },
      styles: {},
    },
    {
      name: 'Экспертный гид',
      slug: 'expert-guide',
      type: TemplateType.ARTICLE,
      description: 'Структурированные блоки, чеклисты, иконки, советы',
      thumbnail: '/images/templates/article-templates/expert-guide-preview.png',
      config: {
        layout: 'guide',
        structuredBlocks: true,
        checklists: true,
        iconBoxes: true,
        tips: true,
      },
      styles: {},
    },
    {
      name: 'Видео-блог',
      slug: 'video-blog',
      type: TemplateType.ARTICLE,
      description: 'Видео как центральный элемент, текст — вторичный',
      thumbnail: '/images/templates/article-templates/video-blog-preview.png',
      config: {
        layout: 'video-blog',
        videoHero: true,
        videoInline: true,
        textSecondary: true,
      },
      styles: {},
    },

    // ── Шаблоны карточек туров (5) ──
    {
      name: 'Горизонтальная карточка',
      slug: 'horizontal-card',
      type: TemplateType.TOUR_CARD,
      description: 'Фото слева, информация справа',
      thumbnail: '/images/templates/tour-card-templates/horizontal-card-preview.png',
      config: {
        layout: 'horizontal',
        imagePosition: 'left',
        imageWidth: '40%',
        showBadges: true,
        showRating: true,
        showPrice: true,
      },
      styles: {},
    },
    {
      name: 'Вертикальная карточка',
      slug: 'vertical-card',
      type: TemplateType.TOUR_CARD,
      description: 'Фото сверху, информация снизу, hover-эффект',
      thumbnail: '/images/templates/tour-card-templates/vertical-card-preview.png',
      config: {
        layout: 'vertical',
        imagePosition: 'top',
        hoverEffect: 'lift',
        showBadges: true,
        showRating: true,
        showPrice: true,
      },
      styles: {},
    },
    {
      name: 'Панорамная карточка',
      slug: 'panoramic-card',
      type: TemplateType.TOUR_CARD,
      description: 'Широкая, фото на всю ширину, overlay с текстом',
      thumbnail: '/images/templates/tour-card-templates/panoramic-card-preview.png',
      config: {
        layout: 'panoramic',
        aspectRatio: '21/9',
        textOverlay: true,
        gradientOverlay: true,
      },
      styles: {},
    },
    {
      name: 'Мини-карточка',
      slug: 'mini-card',
      type: TemplateType.TOUR_CARD,
      description: 'Компактная, для сетки, быстрый просмотр',
      thumbnail: '/images/templates/tour-card-templates/mini-card-preview.png',
      config: {
        layout: 'compact',
        showImage: true,
        showTitle: true,
        showPrice: true,
        showCountry: true,
        minimal: true,
      },
      styles: {},
    },
    {
      name: 'VIP-карточка',
      slug: 'vip-card',
      type: TemplateType.TOUR_CARD,
      description: 'Большая, с видео-фоном, премиальное оформление',
      thumbnail: '/images/templates/tour-card-templates/vip-card-preview.png',
      config: {
        layout: 'vip',
        videoBackground: true,
        largeSize: true,
        premiumBadge: true,
        parallaxImage: true,
      },
      styles: {},
    },

    // ── Шаблоны Hero-секций (5) ──
    {
      name: 'Видео Hero',
      slug: 'video-hero',
      type: TemplateType.HERO,
      description: 'Полноэкранное видео с текстовым overlay',
      thumbnail: '/images/templates/hero-templates/video-hero-preview.png',
      config: {
        type: 'video',
        fullScreen: true,
        overlayGradient: 'bottom',
        showSearch: true,
        showScrollIndicator: true,
      },
      styles: {},
    },
    {
      name: 'Параллакс Hero',
      slug: 'parallax-hero',
      type: TemplateType.HERO,
      description: 'Фото с параллакс-эффектом при скролле',
      thumbnail: '/images/templates/hero-templates/parallax-hero-preview.png',
      config: {
        type: 'parallax',
        fullScreen: true,
        parallaxSpeed: 0.5,
        overlayGradient: 'bottom',
      },
      styles: {},
    },
    {
      name: 'Разделённый Hero',
      slug: 'split-hero',
      type: TemplateType.HERO,
      description: 'Разделённый экран — фото слева, текст справа',
      thumbnail: '/images/templates/hero-templates/split-hero-preview.png',
      config: {
        type: 'split',
        imagePosition: 'left',
        showSearch: false,
      },
      styles: {},
    },
    {
      name: 'Градиент Hero',
      slug: 'gradient-hero',
      type: TemplateType.HERO,
      description: 'Анимированный градиентный фон с частицами',
      thumbnail: '/images/templates/hero-templates/gradient-hero-preview.png',
      config: {
        type: 'gradient',
        animatedGradient: true,
        particles: true,
        showSearch: true,
      },
      styles: {},
    },
    {
      name: 'Карусель Hero',
      slug: 'carousel-hero',
      type: TemplateType.HERO,
      description: 'Слайдер из нескольких фото с автопрокруткой',
      thumbnail: '/images/templates/hero-templates/carousel-hero-preview.png',
      config: {
        type: 'carousel',
        autoplay: true,
        autoplaySpeed: 5000,
        showDots: true,
        showArrows: false,
      },
      styles: {},
    },
  ];

  for (const template of templates) {
    await prisma.template.upsert({
      where: { slug: template.slug },
      update: {},
      create: template,
    });
  }

  console.log(`  ✅ Создано ${templates.length} шаблонов`);
}

// ═══════════════════════════════════════════
// НАСТРОЙКИ САЙТА
// ═══════════════════════════════════════════

async function seedSiteSettings() {
  console.log('⚙️ Создаю настройки сайта...');

  await prisma.siteSettings.upsert({
    where: { id: 'default' },
    update: {},
    create: {
      id: 'default',
      siteName: {
        ru: 'Города и Реки — Ольга Монаенкова',
        en: 'Cities and Rivers — Olga Monayenkova',
        zh: '城市与河流 — 奥尔加·莫纳延科娃',
        de: 'Städte und Flüsse — Olga Monayenkova',
      },
      description: {
        ru: 'Индивидуальные туры в тёплые страны с персональным агентом Ольгой Монаенковой',
        en: 'Individual tours to warm countries with personal agent Olga Monayenkova',
        zh: '与个人代理人奥尔加·莫纳延科娃一起前往温暖国家的个人旅游',
        de: 'Individuelle Reisen in warme Länder mit persönlicher Agentin Olga Monayenkova',
      },
      contacts: {
        phone: '',
        email: '',
        socials: {},
        address: '',
        workingHours: {
          ru: 'Пн-Пт: 10:00-19:00, Сб: 11:00-16:00',
          en: 'Mon-Fri: 10:00-19:00, Sat: 11:00-16:00',
        },
      },
      seo: {
        globalTitle: {
          ru: 'Города и Реки — Турагент Ольга Монаенкова',
          en: 'Cities and Rivers — Travel Agent Olga Monayenkova',
        },
        globalDescription: {
          ru: 'Индивидуальные туры в тёплые страны. Персональный подход, прямые контракты с отелями.',
          en: 'Individual tours to warm countries. Personal approach, direct contracts with hotels.',
        },
        gaId: '',
        ymId: '',
        baiduId: '',
      },
      languages: ['ru', 'en', 'zh', 'de'],
      defaultLanguage: 'ru',
      notifications: {
        email: '',
        telegramBot: '',
        telegramChatId: '',
      },
      security: {
        maxLoginAttempts: 5,
        lockoutDuration: 15,
        sessionDuration: 24,
      },
      analytics: {
        enableTracking: true,
        respectDnt: true,
      },
    },
  });

  console.log('  ✅ Настройки сайта созданы');
}

// ═══════════════════════════════════════════
// ПЕРЕВОДЫ ИНТЕРФЕЙСА
// ═══════════════════════════════════════════

async function seedTranslations() {
  console.log('🌐 Создаю базовые переводы...');

  const translations: { key: string; namespace: string; language: string; value: string }[] = [
    // ── Общие (common) ──
    { key: 'nav.home', namespace: 'common', language: 'ru', value: 'Главная' },
    { key: 'nav.home', namespace: 'common', language: 'en', value: 'Home' },
    { key: 'nav.home', namespace: 'common', language: 'zh', value: '首页' },
    { key: 'nav.home', namespace: 'common', language: 'de', value: 'Startseite' },

    { key: 'nav.tours', namespace: 'common', language: 'ru', value: 'Туры' },
    { key: 'nav.tours', namespace: 'common', language: 'en', value: 'Tours' },
    { key: 'nav.tours', namespace: 'common', language: 'zh', value: '旅游' },
    { key: 'nav.tours', namespace: 'common', language: 'de', value: 'Touren' },

    { key: 'nav.blog', namespace: 'common', language: 'ru', value: 'Статьи' },
    { key: 'nav.blog', namespace: 'common', language: 'en', value: 'Blog' },
    { key: 'nav.blog', namespace: 'common', language: 'zh', value: '文章' },
    { key: 'nav.blog', namespace: 'common', language: 'de', value: 'Blog' },

    { key: 'nav.about', namespace: 'common', language: 'ru', value: 'Обо мне' },
    { key: 'nav.about', namespace: 'common', language: 'en', value: 'About' },
    { key: 'nav.about', namespace: 'common', language: 'zh', value: '关于我' },
    { key: 'nav.about', namespace: 'common', language: 'de', value: 'Über mich' },

    { key: 'nav.contacts', namespace: 'common', language: 'ru', value: 'Контакты' },
    { key: 'nav.contacts', namespace: 'common', language: 'en', value: 'Contacts' },
    { key: 'nav.contacts', namespace: 'common', language: 'zh', value: '联系方式' },
    { key: 'nav.contacts', namespace: 'common', language: 'de', value: 'Kontakte' },

    { key: 'search.placeholder', namespace: 'common', language: 'ru', value: 'Поиск туров и статей...' },
    { key: 'search.placeholder', namespace: 'common', language: 'en', value: 'Search tours and articles...' },
    { key: 'search.placeholder', namespace: 'common', language: 'zh', value: '搜索旅游和文章...' },
    { key: 'search.placeholder', namespace: 'common', language: 'de', value: 'Touren und Artikel suchen...' },

    { key: 'btn.findTour', namespace: 'common', language: 'ru', value: 'Подобрать тур' },
    { key: 'btn.findTour', namespace: 'common', language: 'en', value: 'Find a tour' },
    { key: 'btn.findTour', namespace: 'common', language: 'zh', value: '选择旅游' },
    { key: 'btn.findTour', namespace: 'common', language: 'de', value: 'Tour finden' },

    { key: 'btn.learnMore', namespace: 'common', language: 'ru', value: 'Узнать больше' },
    { key: 'btn.learnMore', namespace: 'common', language: 'en', value: 'Learn more' },
    { key: 'btn.learnMore', namespace: 'common', language: 'zh', value: '了解更多' },
    { key: 'btn.learnMore', namespace: 'common', language: 'de', value: 'Mehr erfahren' },

    { key: 'btn.readMore', namespace: 'common', language: 'ru', value: 'Читать →' },
    { key: 'btn.readMore', namespace: 'common', language: 'en', value: 'Read →' },
    { key: 'btn.readMore', namespace: 'common', language: 'zh', value: '阅读 →' },
    { key: 'btn.readMore', namespace: 'common', language: 'de', value: 'Lesen →' },

    { key: 'btn.submit', namespace: 'common', language: 'ru', value: 'Отправить' },
    { key: 'btn.submit', namespace: 'common', language: 'en', value: 'Submit' },
    { key: 'btn.submit', namespace: 'common', language: 'zh', value: '发送' },
    { key: 'btn.submit', namespace: 'common', language: 'de', value: 'Senden' },

    { key: 'btn.loadMore', namespace: 'common', language: 'ru', value: 'Загрузить ещё' },
    { key: 'btn.loadMore', namespace: 'common', language: 'en', value: 'Load more' },
    { key: 'btn.loadMore', namespace: 'common', language: 'zh', value: '加载更多' },
    { key: 'btn.loadMore', namespace: 'common', language: 'de', value: 'Mehr laden' },

    // ── Главная (home) ──
    { key: 'home.hero.title', namespace: 'home', language: 'ru', value: 'Откройте мир с Ольгой Монаенковой' },
    { key: 'home.hero.title', namespace: 'home', language: 'en', value: 'Discover the world with Olga Monayenkova' },
    { key: 'home.hero.title', namespace: 'home', language: 'zh', value: '与奥尔加·莫纳延科娃一起探索世界' },
    { key: 'home.hero.title', namespace: 'home', language: 'de', value: 'Entdecken Sie die Welt mit Olga Monayenkova' },

    { key: 'home.hero.subtitle', namespace: 'home', language: 'ru', value: 'Индивидуальные туры в тёплые страны' },
    { key: 'home.hero.subtitle', namespace: 'home', language: 'en', value: 'Individual tours to warm countries' },
    { key: 'home.hero.subtitle', namespace: 'home', language: 'zh', value: '前往温暖国家的个人旅游' },
    { key: 'home.hero.subtitle', namespace: 'home', language: 'de', value: 'Individuelle Touren in warme Länder' },

    { key: 'home.destinations.title', namespace: 'home', language: 'ru', value: 'Популярные направления' },
    { key: 'home.destinations.title', namespace: 'home', language: 'en', value: 'Popular destinations' },
    { key: 'home.destinations.title', namespace: 'home', language: 'zh', value: '热门目的地' },
    { key: 'home.destinations.title', namespace: 'home', language: 'de', value: 'Beliebte Reiseziele' },

    { key: 'home.hotTours.title', namespace: 'home', language: 'ru', value: 'Горящие туры' },
    { key: 'home.hotTours.title', namespace: 'home', language: 'en', value: 'Hot tours' },
    { key: 'home.hotTours.title', namespace: 'home', language: 'zh', value: '特价旅游' },
    { key: 'home.hotTours.title', namespace: 'home', language: 'de', value: 'Last-Minute-Reisen' },

    { key: 'home.about.title', namespace: 'home', language: 'ru', value: 'Обо мне' },
    { key: 'home.about.title', namespace: 'home', language: 'en', value: 'About me' },
    { key: 'home.about.title', namespace: 'home', language: 'zh', value: '关于我' },
    { key: 'home.about.title', namespace: 'home', language: 'de', value: 'Über mich' },

    { key: 'home.articles.title', namespace: 'home', language: 'ru', value: 'Последние статьи' },
    { key: 'home.articles.title', namespace: 'home', language: 'en', value: 'Latest articles' },
    { key: 'home.articles.title', namespace: 'home', language: 'zh', value: '最新文章' },
    { key: 'home.articles.title', namespace: 'home', language: 'de', value: 'Neueste Artikel' },

    { key: 'home.testimonials.title', namespace: 'home', language: 'ru', value: 'Отзывы клиентов' },
    { key: 'home.testimonials.title', namespace: 'home', language: 'en', value: 'Client reviews' },
    { key: 'home.testimonials.title', namespace: 'home', language: 'zh', value: '客户评价' },
    { key: 'home.testimonials.title', namespace: 'home', language: 'de', value: 'Kundenbewertungen' },

    { key: 'home.contact.title', namespace: 'home', language: 'ru', value: 'Свяжитесь со мной' },
    { key: 'home.contact.title', namespace: 'home', language: 'en', value: 'Contact me' },
    { key: 'home.contact.title', namespace: 'home', language: 'zh', value: '联系我' },
    { key: 'home.contact.title', namespace: 'home', language: 'de', value: 'Kontaktieren Sie mich' },

    // ── Туры (tours) ──
    { key: 'tours.hero.title', namespace: 'tours', language: 'ru', value: 'Найдите свой идеальный тур' },
    { key: 'tours.hero.title', namespace: 'tours', language: 'en', value: 'Find your perfect tour' },
    { key: 'tours.hero.title', namespace: 'tours', language: 'zh', value: '找到您的完美旅游' },
    { key: 'tours.hero.title', namespace: 'tours', language: 'de', value: 'Finden Sie Ihre perfekte Tour' },

    { key: 'tours.filter.country', namespace: 'tours', language: 'ru', value: 'Страна' },
    { key: 'tours.filter.country', namespace: 'tours', language: 'en', value: 'Country' },
    { key: 'tours.filter.type', namespace: 'tours', language: 'ru', value: 'Тип тура' },
    { key: 'tours.filter.type', namespace: 'tours', language: 'en', value: 'Tour type' },
    { key: 'tours.filter.dates', namespace: 'tours', language: 'ru', value: 'Даты' },
    { key: 'tours.filter.dates', namespace: 'tours', language: 'en', value: 'Dates' },
    { key: 'tours.filter.price', namespace: 'tours', language: 'ru', value: 'Цена' },
    { key: 'tours.filter.price', namespace: 'tours', language: 'en', value: 'Price' },
    { key: 'tours.filter.duration', namespace: 'tours', language: 'ru', value: 'Длительность' },
    { key: 'tours.filter.duration', namespace: 'tours', language: 'en', value: 'Duration' },
    { key: 'tours.filter.search', namespace: 'tours', language: 'ru', value: 'Найти туры' },
    { key: 'tours.filter.search', namespace: 'tours', language: 'en', value: 'Find tours' },
    { key: 'tours.filter.clear', namespace: 'tours', language: 'ru', value: 'Сбросить фильтры' },
    { key: 'tours.filter.clear', namespace: 'tours', language: 'en', value: 'Clear filters' },
    { key: 'tours.results.found', namespace: 'tours', language: 'ru', value: 'Найдено туров' },
    { key: 'tours.results.found', namespace: 'tours', language: 'en', value: 'Tours found' },
    { key: 'tours.results.empty', namespace: 'tours', language: 'ru', value: 'По вашему запросу ничего не найдено' },
    { key: 'tours.results.empty', namespace: 'tours', language: 'en', value: 'No tours found for your request' },
    { key: 'tours.sort.popular', namespace: 'tours', language: 'ru', value: 'По популярности' },
    { key: 'tours.sort.popular', namespace: 'tours', language: 'en', value: 'By popularity' },
    { key: 'tours.sort.priceAsc', namespace: 'tours', language: 'ru', value: 'По цене ↑' },
    { key: 'tours.sort.priceAsc', namespace: 'tours', language: 'en', value: 'Price ↑' },
    { key: 'tours.sort.priceDesc', namespace: 'tours', language: 'ru', value: 'По цене ↓' },
    { key: 'tours.sort.priceDesc', namespace: 'tours', language: 'en', value: 'Price ↓' },
    { key: 'tours.sort.newest', namespace: 'tours', language: 'ru', value: 'По новизне' },
    { key: 'tours.sort.newest', namespace: 'tours', language: 'en', value: 'Newest' },

    // ── Блог (blog) ──
    { key: 'blog.hero.title', namespace: 'blog', language: 'ru', value: 'Блог Ольги Монаенковой' },
    { key: 'blog.hero.title', namespace: 'blog', language: 'en', value: 'Olga Monayenkova\'s Blog' },
    { key: 'blog.hero.subtitle', namespace: 'blog', language: 'ru', value: 'Истории, советы и вдохновение для путешествий' },
    { key: 'blog.hero.subtitle', namespace: 'blog', language: 'en', value: 'Stories, tips and travel inspiration' },
    { key: 'blog.filter.all', namespace: 'blog', language: 'ru', value: 'Все' },
    { key: 'blog.filter.all', namespace: 'blog', language: 'en', value: 'All' },
    { key: 'blog.filter.news', namespace: 'blog', language: 'ru', value: 'Новости' },
    { key: 'blog.filter.news', namespace: 'blog', language: 'en', value: 'News' },
    { key: 'blog.filter.stories', namespace: 'blog', language: 'ru', value: 'Истории' },
    { key: 'blog.filter.stories', namespace: 'blog', language: 'en', value: 'Stories' },
    { key: 'blog.filter.tips', namespace: 'blog', language: 'ru', value: 'Советы' },
    { key: 'blog.filter.tips', namespace: 'blog', language: 'en', value: 'Tips' },
    { key: 'blog.filter.guides', namespace: 'blog', language: 'ru', value: 'Гиды' },
    { key: 'blog.filter.guides', namespace: 'blog', language: 'en', value: 'Guides' },
    { key: 'blog.filter.lifehacks', namespace: 'blog', language: 'ru', value: 'Лайфхаки' },
    { key: 'blog.filter.lifehacks', namespace: 'blog', language: 'en', value: 'Lifehacks' },
    { key: 'blog.readTime', namespace: 'blog', language: 'ru', value: 'мин чтения' },
    { key: 'blog.readTime', namespace: 'blog', language: 'en', value: 'min read' },

    // ── Контакты (contacts) ──
    { key: 'contacts.hero.title', namespace: 'contacts', language: 'ru', value: 'Свяжитесь со мной' },
    { key: 'contacts.hero.title', namespace: 'contacts', language: 'en', value: 'Contact me' },
    { key: 'contacts.form.name', namespace: 'contacts', language: 'ru', value: 'Имя' },
    { key: 'contacts.form.name', namespace: 'contacts', language: 'en', value: 'Name' },
    { key: 'contacts.form.phone', namespace: 'contacts', language: 'ru', value: 'Телефон' },
    { key: 'contacts.form.phone', namespace: 'contacts', language: 'en', value: 'Phone' },
    { key: 'contacts.form.email', namespace: 'contacts', language: 'ru', value: 'Email' },
    { key: 'contacts.form.email', namespace: 'contacts', language: 'en', value: 'Email' },
    { key: 'contacts.form.contactMethod', namespace: 'contacts', language: 'ru', value: 'Предпочтительный способ связи' },
    { key: 'contacts.form.contactMethod', namespace: 'contacts', language: 'en', value: 'Preferred contact method' },
    { key: 'contacts.form.country', namespace: 'contacts', language: 'ru', value: 'Страна, которую хотите посетить' },
    { key: 'contacts.form.country', namespace: 'contacts', language: 'en', value: 'Country you want to visit' },
    { key: 'contacts.form.dates', namespace: 'contacts', language: 'ru', value: 'Даты поездки' },
    { key: 'contacts.form.dates', namespace: 'contacts', language: 'en', value: 'Travel dates' },
    { key: 'contacts.form.people', namespace: 'contacts', language: 'ru', value: 'Количество человек' },
    { key: 'contacts.form.people', namespace: 'contacts', language: 'en', value: 'Number of people' },
    { key: 'contacts.form.budget', namespace: 'contacts', language: 'ru', value: 'Бюджет' },
    { key: 'contacts.form.budget', namespace: 'contacts', language: 'en', value: 'Budget' },
    { key: 'contacts.form.comment', namespace: 'contacts', language: 'ru', value: 'Комментарий' },
    { key: 'contacts.form.comment', namespace: 'contacts', language: 'en', value: 'Comment' },
    { key: 'contacts.form.consent', namespace: 'contacts', language: 'ru', value: 'Согласие на обработку данных' },
    { key: 'contacts.form.consent', namespace: 'contacts', language: 'en', value: 'Consent to data processing' },
    { key: 'contacts.form.success', namespace: 'contacts', language: 'ru', value: 'Заявка отправлена! Я свяжусь с вами в ближайшее время.' },
    { key: 'contacts.form.success', namespace: 'contacts', language: 'en', value: 'Request sent! I will contact you shortly.' },

    // ── Ошибки (errors) ──
    { key: 'error.404.title', namespace: 'errors', language: 'ru', value: 'Страница не найдена' },
    { key: 'error.404.title', namespace: 'errors', language: 'en', value: 'Page not found' },
    { key: 'error.404.description', namespace: 'errors', language: 'ru', value: 'Запрашиваемая страница не существует или была перемещена' },
    { key: 'error.404.description', namespace: 'errors', language: 'en', value: 'The requested page does not exist or has been moved' },
    { key: 'error.404.back', namespace: 'errors', language: 'ru', value: 'Вернуться на главную' },
    { key: 'error.404.back', namespace: 'errors', language: 'en', value: 'Back to home' },
    { key: 'error.500.title', namespace: 'errors', language: 'ru', value: 'Внутренняя ошибка сервера' },
    { key: 'error.500.title', namespace: 'errors', language: 'en', value: 'Internal server error' },
    { key: 'error.500.description', namespace: 'errors', language: 'ru', value: 'Что-то пошло не так. Попробуйте позже.' },
    { key: 'error.500.description', namespace: 'errors', language: 'en', value: 'Something went wrong. Please try again later.' },

    // ── Валидация (validation) ──
    { key: 'validation.required', namespace: 'validation', language: 'ru', value: 'Это поле обязательно' },
    { key: 'validation.required', namespace: 'validation', language: 'en', value: 'This field is required' },
    { key: 'validation.email', namespace: 'validation', language: 'ru', value: 'Введите корректный email' },
    { key: 'validation.email', namespace: 'validation', language: 'en', value: 'Enter a valid email' },
    { key: 'validation.phone', namespace: 'validation', language: 'ru', value: 'Введите корректный номер телефона' },
    { key: 'validation.phone', namespace: 'validation', language: 'en', value: 'Enter a valid phone number' },
    { key: 'validation.minLength', namespace: 'validation', language: 'ru', value: 'Минимум {min} символов' },
    { key: 'validation.minLength', namespace: 'validation', language: 'en', value: 'Minimum {min} characters' },

    // ── Админка (admin) ──
    { key: 'admin.dashboard.title', namespace: 'admin', language: 'ru', value: 'Панель управления' },
    { key: 'admin.dashboard.title', namespace: 'admin', language: 'en', value: 'Dashboard' },
    { key: 'admin.tours.title', namespace: 'admin', language: 'ru', value: 'Туры' },
    { key: 'admin.tours.title', namespace: 'admin', language: 'en', value: 'Tours' },
    { key: 'admin.articles.title', namespace: 'admin', language: 'ru', value: 'Статьи' },
    { key: 'admin.articles.title', namespace: 'admin', language: 'en', value: 'Articles' },
    { key: 'admin.pages.title', namespace: 'admin', language: 'ru', value: 'Страницы' },
    { key: 'admin.pages.title', namespace: 'admin', language: 'en', value: 'Pages' },
    { key: 'admin.templates.title', namespace: 'admin', language: 'ru', value: 'Шаблоны' },
    { key: 'admin.templates.title', namespace: 'admin', language: 'en', value: 'Templates' },
    { key: 'admin.media.title', namespace: 'admin', language: 'ru', value: 'Медиа' },
    { key: 'admin.media.title', namespace: 'admin', language: 'en', value: 'Media' },
    { key: 'admin.bookings.title', namespace: 'admin', language: 'ru', value: 'Заявки' },
    { key: 'admin.bookings.title', namespace: 'admin', language: 'en', value: 'Bookings' },
    { key: 'admin.analytics.title', namespace: 'admin', language: 'ru', value: 'Аналитика' },
    { key: 'admin.analytics.title', namespace: 'admin', language: 'en', value: 'Analytics' },
    { key: 'admin.settings.title', namespace: 'admin', language: 'ru', value: 'Настройки' },
    { key: 'admin.settings.title', namespace: 'admin', language: 'en', value: 'Settings' },
    { key: 'admin.logout', namespace: 'admin', language: 'ru', value: 'Выйти' },
    { key: 'admin.logout', namespace: 'admin', language: 'en', value: 'Logout' },
    { key: 'admin.save', namespace: 'admin', language: 'ru', value: 'Сохранить' },
    { key: 'admin.save', namespace: 'admin', language: 'en', value: 'Save' },
    { key: 'admin.cancel', namespace: 'admin', language: 'ru', value: 'Отмена' },
    { key: 'admin.cancel', namespace: 'admin', language: 'en', value: 'Cancel' },
    { key: 'admin.delete', namespace: 'admin', language: 'ru', value: 'Удалить' },
    { key: 'admin.delete', namespace: 'admin', language: 'en', value: 'Delete' },
    { key: 'admin.edit', namespace: 'admin', language: 'ru', value: 'Редактировать' },
    { key: 'admin.edit', namespace: 'admin', language: 'en', value: 'Edit' },
    { key: 'admin.create', namespace: 'admin', language: 'ru', value: 'Создать' },
    { key: 'admin.create', namespace: 'admin', language: 'en', value: 'Create' },
    { key: 'admin.preview', namespace: 'admin', language: 'ru', value: 'Предпросмотр' },
    { key: 'admin.preview', namespace: 'admin', language: 'en', value: 'Preview' },
    { key: 'admin.publish', namespace: 'admin', language: 'ru', value: 'Опубликовать' },
    { key: 'admin.publish', namespace: 'admin', language: 'en', value: 'Publish' },
    { key: 'admin.draft', namespace: 'admin', language: 'ru', value: 'Черновик' },
    { key: 'admin.draft', namespace: 'admin', language: 'en', value: 'Draft' },
    { key: 'admin.published', namespace: 'admin', language: 'ru', value: 'Опубликовано' },
    { key: 'admin.published', namespace: 'admin', language: 'en', value: 'Published' },
    { key: 'admin.status', namespace: 'admin', language: 'ru', value: 'Статус' },
    { key: 'admin.status', namespace: 'admin', language: 'en', value: 'Status' },
  ];

  // Массовая вставка переводов
  for (const t of translations) {
    await prisma.translation.upsert({
      where: {
        key_namespace_language: {
          key: t.key,
          namespace: t.namespace,
          language: t.language,
        },
      },
      update: { value: t.value },
      create: t,
    });
  }

  console.log(`  ✅ Создано ${translations.length} переводов`);
}

// ═══════════════════════════════════════════
// СИСТЕМНЫЕ СТРАНИЦЫ
// ═══════════════════════════════════════════

async function seedPages() {
  console.log('📄 Создаю системные страницы...');

  const pages: Prisma.PageCreateInput[] = [
    {
      slug: 'about',
      title: {
        ru: 'Обо мне',
        en: 'About me',
        zh: '关于我',
        de: 'Über mich',
      },
      content: [],
      isSystem: true,
      status: Status.PUBLISHED,
    },
    {
      slug: 'contacts',
      title: {
        ru: 'Контакты',
        en: 'Contacts',
        zh: '联系方式',
        de: 'Kontakte',
      },
      content: [],
      isSystem: true,
      status: Status.PUBLISHED,
    },
    {
      slug: 'privacy',
      title: {
        ru: 'Политика конфиденциальности',
        en: 'Privacy policy',
        zh: '隐私政策',
        de: 'Datenschutzrichtlinie',
      },
      content: [],
      isSystem: true,
      status: Status.PUBLISHED,
    },
  ];

  for (const page of pages) {
    await prisma.page.upsert({
      where: { slug: page.slug },
      update: {},
      create: page,
    });
  }

  console.log(`  ✅ Создано ${pages.length} системных страниц`);
}

// ═══════════════════════════════════════════
// ЗАПУСК
// ═══════════════════════════════════════════

main()
  .catch((e) => {
    console.error('❌ Ошибка сидирования:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });