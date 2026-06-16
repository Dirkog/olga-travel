import { type ReactNode } from 'react';

interface LangNotFoundProps {
  params: Promise<{ lang: string }>;
}

export default async function LangNotFound({ params }: LangNotFoundProps) {
  const { lang } = await params;

  const messages: Record<string, { title: string; description: string }> = {
    ru: {
      title: 'Страница не найдена',
      description: 'Запрашиваемая страница не существует',
    },
    en: {
      title: 'Page not found',
      description: 'The requested page does not exist',
    },
    zh: {
      title: '页面未找到',
      description: '请求的页面不存在',
    },
    de: {
      title: 'Seite nicht gefunden',
      description: 'Die angeforderte Seite existiert nicht',
    },
  };

  const msg = messages[lang] || messages.ru;

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="text-center">
        <p className="text-8xl font-display font-bold text-primary-800/10 mb-4">404</p>
        <h1 className="text-h2 font-display font-semibold text-text mb-3">{msg.title}</h1>
        <p className="text-body text-gray-500">{msg.description}</p>
      </div>
    </div>
  );
}