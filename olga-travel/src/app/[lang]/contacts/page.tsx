import { type Metadata } from 'next';

interface ContactsPageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: ContactsPageProps): Promise<Metadata> {
  const { lang } = await params;
  const titles: Record<string, string> = {
    ru: 'Контакты — Города и Реки',
    en: 'Contacts — Cities and Rivers',
    zh: '联系方式 — 城市与河流',
    de: 'Kontakte — Städte und Flüsse',
  };

  return {
    title: titles[lang] || titles.ru,
  };
}

/**
 * Страница контактов
 */
export default async function ContactsPage({ params }: ContactsPageProps) {
  const { lang } = await params;

  return (
    <main className="min-h-screen">
      <section className="relative py-24 bg-gradient-warm">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-display-md font-display font-semibold text-text mb-4">
            {lang === 'ru' && 'Свяжитесь со мной'}
            {lang === 'en' && 'Contact me'}
            {lang === 'zh' && '联系我'}
            {lang === 'de' && 'Kontaktieren Sie mich'}
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            {lang === 'ru' && 'Я всегда рада помочь вам спланировать идеальное путешествие'}
            {lang === 'en' && 'I am always happy to help you plan the perfect trip'}
            {lang === 'zh' && '我总是很乐意帮助您计划完美的旅行'}
            {lang === 'de' && 'Ich helfe Ihnen gerne bei der Planung der perfekten Reise'}
          </p>
        </div>
      </section>

      <section className="section bg-background">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400 text-lg">
            {lang === 'ru' && 'Контактная информация будет добавлена чер

Продолжаю создавать файлы проекта. Следующие — оставшиеся страницы и компоненты.<longcat_tool_call>Write
<longcat_arg_key>file_path</longcat_arg_key>
<longcat_arg_value>olga-travel/src/app/[lang]/contacts/page.tsx</longcat_arg_value>
<longcat_arg_key>content</longcat_arg_key>
<longcat_arg_value>import { type Metadata } from 'next';

interface ContactsPageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: ContactsPageProps): Promise<Metadata> {
  const { lang } = await params;
  const titles: Record<string, string> = {
    ru: 'Контакты — Города и Реки',
    en: 'Contacts — Cities and Rivers',
    zh: '联系方式 — 城市与河流',
    de: 'Kontakte — Städte und Flüsse',
  };

  return {
    title: titles[lang] || titles.ru,
  };
}

export default async function ContactsPage({ params }: ContactsPageProps) {
  const { lang } = await params;

  return (
    <main className="min-h-screen">
      <section className="relative py-24 bg-gradient-warm">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-display-md font-display font-semibold text-text mb-4">
            {lang === 'ru' && 'Свяжитесь со мной'}
            {lang === 'en' && 'Contact me'}
            {lang === 'zh' && '联系我'}
            {lang === 'de' && 'Kontaktieren Sie mich'}
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            {lang === 'ru' && 'Я всегда рада помочь вам спланировать идеальное путешествие'}
            {lang === 'en' && 'I am always happy to help you plan the perfect trip'}
            {lang === 'zh' && '我总是很乐意帮助您计划完美的旅行'}
            {lang === 'de' && 'Ich helfe Ihnen gerne bei der Planung der perfekten Reise'}
          </p>
        </div>
      </section>

      <section className="section bg-background">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400 text-lg">
            {lang === 'ru' && 'Контактная информация будет добавлена через админ-панель'}
            {lang === 'en' && 'Contact information will be added via admin panel'}
            {lang === 'zh' && '联系信息将通过管理面板添加'}
            {lang === 'de' && 'Kontaktinformationen werden über das Admin-Panel hinzugefügt'}
          </p>
        </div>
      </section>
    </main>
  );
}