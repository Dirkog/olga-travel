import { type Metadata } from 'next';

interface BlogPageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { lang } = await params;
  const titles: Record<string, string> = {
    ru: 'Блог — Города и Реки',
    en: 'Blog — Cities and Rivers',
    zh: '博客 — 城市与河流',
    de: 'Blog — Städte und Flüsse',
  };

  return {
    title: titles[lang] || titles.ru,
  };
}

/**
 * Страница блога/статей
 */
export default async function BlogPage({ params }: BlogPageProps) {
  const { lang } = await params;

  return (
    <main className="min-h-screen">
      <section className="relative py-24 bg-gradient-warm">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-display-md font-display font-semibold text-text mb-4">
            {lang === 'ru' && 'Блог Ольги Монаенковой'}
            {lang === 'en' && "Olga Monayenkova's Blog"}
            {lang === 'zh' && '奥尔加·莫纳延科娃的博客'}
            {lang === 'de' && 'Olga Monayenkovas Blog'}
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            {lang === 'ru' && 'Истории, советы и вдохновение для путешествий'}
            {lang === 'en' && 'Stories, tips and travel inspiration'}
            {lang === 'zh' && '旅行故事、建议和灵感'}
            {lang === 'de' && 'Geschichten, Tipps und Reis Inspiration'}
          </p>
        </div>
      </section>

      <section className="section bg-background">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400 text-lg">
            {lang === 'ru' && 'Статьи будут добавлены через админ-панель'}
            {lang === 'en' && 'Articles will be added via admin panel'}
            {lang === 'zh' && '文章将通过管理面板添加'}
            {lang === 'de' && 'Artikel werden über das Admin-Panel hinzugefügt'}
          </p>
        </div>
      </section>
    </main>
  );
}