import Link from 'next/link';
import { Globe, Heart } from 'lucide-react';
import APP_CONFIG from '@/config/app.config';

interface FooterProps {
  lang: string;
}

/**
 * Компонент Footer (подвал сайта)
 */
export default function Footer({ lang }: FooterProps) {
  const prefix = lang === 'ru' ? '' : `/${lang}`;

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-900 text-white">
      {/* Основной контент */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* О компании */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                <Globe className="w-5 h-5 text-secondary-400" />
              </div>
              <h3 className="text-xl font-display font-bold">{APP_CONFIG.name}</h3>
            </div>
            <p className="text-white/60 max-w-md mb-6">
              {lang === 'ru' && APP_CONFIG.description}
              {lang === 'en' && 'Premium travel portal of Olga Monayenkova. Individual tours to warm countries with a personal approach.'}
              {lang === 'zh' && '奥尔加·莫纳延科娃的高级旅游门户网站。以个人方式前往温暖国家的个人旅游。'}
              {lang === 'de' && 'Premium-Portal von Olga Monayenkova. Individuelle Reisen in warme Länder mit persönlichem Ansatz.'}
            </p>

            {/* Языки */}
            <div className="flex items-center gap-2">
              {APP_CONFIG.languages.map((language) => (
                <Link
                  key={language}
                  href={`/${language === 'ru' ? '' : language}`}
                  className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                    lang === language
                      ? 'bg-secondary-400 text-white'
                      : 'bg-white/10 text-white/60 hover:bg-white/20 hover:text-white'
                  }`}
                >
                  {APP_CONFIG.locales[language]?.flag} {APP_CONFIG.locales[language]?.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Навигация */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-4">
              {lang === 'ru' ? 'Навигация' : 'Navigation'}
            </h4>
            <nav className="space-y-3">
              <FooterLink href={`${prefix}/tours`}>
                {lang === 'ru' ? 'Туры' : 'Tours'}
              </FooterLink>
              <FooterLink href={`${prefix}/blog`}>
                {lang === 'ru' ? 'Статьи' : 'Blog'}
              </FooterLink>
              <FooterLink href={`${prefix}/about`}>
                {lang === 'ru' ? 'Обо мне' : 'About'}
              </FooterLink>
              <FooterLink href={`${prefix}/contacts`}>
                {lang === 'ru' ? 'Контакты' : 'Contacts'}
              </FooterLink>
            </nav>
          </div>

          {/* Контакты */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-4">
              {lang === 'ru' ? 'Контакты' : 'Contact'}
            </h4>
            <div className="space-y-3 text-white/60">
              <p className="text-sm">
                {lang === 'ru' && 'Контактная информация будет добавлена через админ-панель'}
                {lang === 'en' && 'Contact information will be added via admin panel'}
                {lang === 'zh' && '联系信息将通过管理面板添加'}
                {lang === 'de' && 'Kontaktinformationen werden über das Admin-Panel hinzugefügt'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Нижняя полоса */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-white/40">
              © {currentYear} {APP_CONFIG.name}. {lang === 'ru' ? 'Все права защищены.' : 'All rights reserved.'}
            </p>
            <p className="text-sm text-white/40 flex items-center gap-1">
              {lang === 'ru' && 'Сделано с'}
              {lang === 'en' && 'Made with'}
              {lang === 'zh' && '用'}
              {lang === 'de' && 'Mit'}
              <Heart className="w-3.5 h-3.5 text-accent-500 fill-accent-500" />
              {lang === 'ru' && 'от OWL'}
              {lang === 'en' && 'by OWL'}
              {lang === 'zh' && '由 OWL'}
              {lang === 'de' && 'von OWL'}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="block text-white/60 hover:text-white transition-colors text-sm"
    >
      {children}
    </Link>
  );
}