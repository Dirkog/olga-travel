import { type Metadata } from 'next';

interface ToursPageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: ToursPageProps): Promise<Metadata> {
  const { lang } = await params;
  const titles: Record<string, string> = {
    ru: 'Туры — Города и Реки',
    en: 'Tours — Cities and Rivers',
    zh: '旅游 — 城市与河流',
    de: 'Touren — Städte und Flüsse',
  };

  return {
    title: titles[lang] || titles.ru,
  };
}

/**
 * Страница каталога туров
 * Пока заглушка — Ольга наполнит контент через админку
 */
export default async function ToursPage({ params }: ToursPageProps) {
  const { lang } = await params;

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative py-24 bg-gradient-ocean">
        <div className="absolute inset-0 bg-noise opacity-20" />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-display-md font-display font-bold text-white mb-4">
            {lang === 'ru' && 'Найдите свой идеальный тур'}
            {lang === 'en' && 'Find your perfect tour'}
            {lang === 'zh' && '找到您的完美旅游'}
            {lang === 'de' && 'Finden Sie Ihre perfekte Tour'}
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            {lang === 'ru' && 'Более 100 туров в тёплые страны'}
            {lang === 'en' && 'Over 100 tours to warm countries'}
            {lang === 'zh' && '超过100个温暖国家的旅游'}
            {lang === 'de' && 'Über 100 Touren in warme Länder'}
          </p>
        </div>
      </section>

      {/* Заглушка */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400 text-lg">
            {lang === 'ru' && 'Туры будут добавлены через админ-панель'}
            {lang === 'en' && 'Tours will be added via admin panel'}
            {lang === 'zh' && '旅游将通过管理面板添加'}
            {lang === 'de' && 'Touren werden über das Admin-Panel hinzugefügt'}
          </p>
        </div>
      </section>
    </main>
  );
}