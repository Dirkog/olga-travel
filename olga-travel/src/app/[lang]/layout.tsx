import { type ReactNode } from 'react';
import { notFound } from 'next/navigation';
import APP_CONFIG from '@/config/app.config';

// ═══════════════════════════════════════════
// ПАРАМЕТРЫ
// ═══════════════════════════════════════════

interface LangLayoutProps {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}

// Генерация статических параметров для языков
export function generateStaticParams() {
  return APP_CONFIG.languages.map((lang) => ({ lang }));
}

// ═══════════════════════════════════════════
// МЕТА-ДАННЫЕ
// ═══════════════════════════════════════════

export async function generateMetadata({ params }: LangLayoutProps) {
  const { lang } = await params;

  if (!APP_CONFIG.languages.includes(lang as typeof APP_CONFIG.languages[number])) {
    return {};
  }

  const titles: Record<string, string> = {
    ru: 'Города и Реки — Ольга Монаенкова',
    en: 'Cities and Rivers — Olga Monayenkova',
    zh: '城市与河流 — 奥尔加·莫纳延科娃',
    de: 'Städte und Flüsse — Olga Monayenkova',
  };

  const descriptions: Record<string, string> = {
    ru: 'Индивидуальные туры в тёплые страны с персональным агентом Ольгой Монаенковой',
    en: 'Individual tours to warm countries with personal agent Olga Monayenkova',
    zh: '与个人代理人奥尔加·莫纳延科娃一起前往温暖国家的个人旅游',
    de: 'Individuelle Reisen in warme Länder mit persönlicher Agentin Olga Monayenkova',
  };

  return {
    title: titles[lang] || titles.ru,
    description: descriptions[lang] || descriptions.ru,
    alternates: {
      canonical: `/${lang}`,
      languages: Object.fromEntries(
        APP_CONFIG.languages.map((l) => [l, `/${l}`])
      ),
    },
  };
}

// ═══════════════════════════════════════════
// ЛЕЙАУТ
// ═══════════════════════════════════════════

export default async function LangLayout({ children, params }: LangLayoutProps) {
  const { lang } = await params;

  // Проверка валидности языка
  if (!APP_CONFIG.languages.includes(lang as typeof APP_CONFIG.languages[number])) {
    notFound();
  }

  return (
    <div lang={lang} dir="ltr">
      {/* Здесь можно добавить Header, Footer, ChatBot и другие общие компоненты */}
      {children}
    </div>
  );
}