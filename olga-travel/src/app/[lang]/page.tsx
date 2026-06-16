import { type Metadata } from 'next';
import { type ReactNode } from 'react';

interface HomePageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { lang } = await params;
  const titles: Record<string, string> = {
    ru: 'Города и Реки — Индивидуальные туры в тёплые страны',
    en: 'Cities and Rivers — Individual tours to warm countries',
    zh: '城市与河流 — 温暖国家的个人旅游',
    de: 'Städte und Flüsse — Individuelle Reisen in warme Länder',
  };

  return {
    title: titles[lang] || titles.ru,
  };
}

/**
 * Главная страница
 * Пока заглушка — Ольга наполнит контент через админку
 */
export default async function HomePage({ params }: HomePageProps) {
  const { lang } = await params;

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-ocean overflow-hidden">
        {/* Декоративные элементы */}
        <div className="absolute inset-0 bg-noise opacity-30" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-secondary-400/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-400/20 rounded-full blur-3xl" />

        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-display-lg md:text-display-xl font-display font-bold text-white mb-6">
            {lang === 'ru' && 'Откройте мир с Ольгой Монаенковой'}
            {lang === 'en' && 'Discover the world with Olga Monayenkova'}
            {lang === 'zh' && '与奥尔加·莫纳延科娃一起探索世界'}
            {lang === 'de' && 'Entdecken Sie die Welt mit Olga Monayenkova'}
          </h1>
          <p className="text-xl md:text-2xl text-white/80 mb-10 max-w-2xl mx-auto">
            {lang === 'ru' && 'Индивидуальные туры в тёплые страны'}
            {lang === 'en' && 'Individual tours to warm countries'}
            {lang === 'zh' && '前往温暖国家的个人旅游'}
            {lang === 'de' && 'Individuelle Touren in warme Länder'}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`/${lang}/tours`}
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-800 font-medium rounded-xl hover:bg-white/90 transition-colors shadow-soft"
            >
              {lang === 'ru' && 'Подобрать тур'}
              {lang === 'en' && 'Find a tour'}
              {lang === 'zh' && '选择旅游'}
              {lang === 'de' && 'Tour finden'}
            </a>
            <a
              href={`/${lang}/about`}
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/30 text-white font-medium rounded-xl hover:bg-white/10 transition-colors"
            >
              {lang === 'ru' && 'Узнать больше'}
              {lang === 'en' && 'Learn more'}
              {lang === 'zh' && '了解更多'}
              {lang === 'de' && 'Mehr erfahren'}
            </a>
          </div>
        </div>

        {/* Индикатор скролла */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-white/60 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* Заглушка для остальных секций */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400 text-lg">
            {lang === 'ru' && 'Контент будет добавлен через админ-панель'}
            {lang === 'en' && 'Content will be added via admin panel'}
            {lang === 'zh' && '内容将通过管理面板添加'}
            {lang === 'de' && 'Inhalt wird über das Admin-Panel hinzugefügt'}
          </p>
        </div>
      </section>
    </main>
  );
}