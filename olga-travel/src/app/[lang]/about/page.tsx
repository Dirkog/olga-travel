import { type Metadata } from 'next';

interface AboutPageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: AboutPageProps): Promise<Metadata> {
  const { lang } = await params;
  const titles: Record<string, string> = {
    ru: 'Обо мне — Города и Реки',
    en: 'About — Cities and Rivers',
    zh: '关于我 — 城市与河流',
    de: 'Über mich — Städte und Flüsse',
  };

  return {
    title: titles[lang] || titles.ru,
  };
}

/**
 * Страница "Обо мне"
 */
export default async function AboutPage({ params }: AboutPageProps) {
  const { lang } = await params;

  return (
    <main className="min-h-screen">
      <section className="relative py-24 bg-gradient-ocean">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-display-md font-display font-bold text-white mb-4">
            {lang === 'ru' && 'Обо мне'}
            {lang === 'en' && 'About me'}
            {lang === 'zh' && '关于我'}
            {lang === 'de' && 'Über mich'}
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            {lang === 'ru' && 'Ваш персональный турагент'}
            {lang === 'en' && 'Your personal travel agent'}
            {lang === 'zh' && '您的个人旅行代理人'}
            {lang === 'de' && 'Ihr persönlicher Reiseagent'}
          </p>
        </div>
      </section>

      <section className="section bg-background">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400 text-lg">
            {lang === 'ru' && 'Биография будет добавлена через админ-панель'}
            {lang === 'en' && 'Biography will be added via admin panel'}
            {lang === 'zh' && '传记将通过管理面板添加'}
            {lang === 'de' && 'Biografie wird über das Admin-Panel hinzugefügt'}
          </p>
        </div>
      </section>
    </main>
  );
}