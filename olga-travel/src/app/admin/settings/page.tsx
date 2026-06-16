import { prisma } from '@/lib/db/prisma';
import Link from 'next/link';

/**
 * Настройки сайта — главная страница
 */
export default async function SettingsPage() {
  const settings = await prisma.siteSettings.findFirst({
    where: { id: 'default' },
  });

  const sections = [
    {
      title: 'Общие настройки',
      description: 'Название сайта, описание, логотип',
      href: '/admin/settings',
      icon: '⚙️',
    },
    {
      title: 'SEO',
      description: 'Мета-теги, аналитика, верификация',
      href: '/admin/settings/seo',
      icon: '🔍',
    },
    {
      title: 'Контакты',
      description: 'Телефон, email, соцсети, адрес',
      href: '/admin/settings/contacts',
      icon: '📞',
    },
    {
      title: 'Уведомления',
      description: 'Email, Telegram бот',
      href: '/admin/settings/notifications',
      icon: '🔔',
    },
    {
      title: 'Языки',
      description: 'Активные языки, переводы интерфейса',
      href: '/admin/settings/languages',
      icon: '🌍',
    },
    {
      title: 'Интеграции',
      description: 'Google Analytics, Yandex.Metrika, Cloudinary',
      href: '/admin/settings/integrations',
      icon: '🔗',
    },
    {
      title: 'Безопасность',
      description: 'Пароль, 2FA, сессии',
      href: '/admin/settings/security',
      icon: '🔒',
    },
    {
      title: 'Бэкап',
      description: 'Резервное копирование базы данных',
      href: '/admin/settings/backup',
      icon: '💾',
    },
  ];

  return (
    <div>
      <h1 className="text-h2 font-display font-semibold text-text mb-8">Настройки</h1>

      {/* Информация о сайте */}
      <div className="bg-white rounded-2xl shadow-card p-6 mb-8">
        <h2 className="text-h4 font-semibold text-text mb-4">Информация о сайте</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-500">Название</p>
            <p className="font-medium text-text">
              {(settings?.siteName as Record<string, string>)?.ru || 'Не задано'}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Языки</p>
            <p className="font-medium text-text">
              {settings?.languages?.join(', ') || 'ru, en, zh, de'}
            </p>
          </div>
        </div>
      </div>

      {/* Разделы настроек */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {sections.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className="bg-white rounded-2xl shadow-card p-6 hover:shadow-card-hover transition-shadow group"
          >
            <div className="flex items-start gap-4">
              <span className="text-2xl">{section.icon}</span>
              <div>
                <h3 className="font-medium text-text group-hover:text-primary-800 transition-colors">
                  {section.title}
                </h3>
                <p className="text-sm text-gray-500 mt-1">{section.description}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}