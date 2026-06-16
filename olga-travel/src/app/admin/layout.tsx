import { type ReactNode } from 'react';
import { redirect } from 'next/navigation';

interface AdminLayoutProps {
  children: ReactNode;
}

/**
 * Лейаут админ-панели
 * В реальном проекте здесь будет проверка авторизации
 */
export default function AdminLayout({ children }: AdminLayoutProps) {
  // TODO: Проверка авторизации через Supabase Auth
  // const session = await getServerSession();
  // if (!session) redirect('/admin/login');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Сайдбар */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-gray-200 z-10">
        <div className="p-6 border-b border-gray-100">
          <h1 className="text-lg font-display font-semibold text-primary-800">
            Города и Реки
          </h1>
          <p className="text-xs text-gray-400 mt-1">Панель управления</p>
        </div>

        <nav className="p-4 space-y-1">
          <AdminNavItem href="/admin/dashboard" label="Дашборд" />
          <AdminNavItem href="/admin/tours" label="Туры" />
          <AdminNavItem href="/admin/articles" label="Статьи" />
          <AdminNavItem href="/admin/pages" label="Страницы" />
          <AdminNavItem href="/admin/templates" label="Шаблоны" />
          <AdminNavItem href="/admin/media" label="Медиа" />
          <AdminNavItem href="/admin/bookings" label="Заявки" />
          <AdminNavItem href="/admin/reviews" label="Отзывы" />
          <AdminNavItem href="/admin/analytics" label="Аналитика" />
          <AdminNavItem href="/admin/settings" label="Настройки" />
        </nav>
      </aside>

      {/* Основной контент */}
      <main className="ml-64 p-8">
        {children}
      </main>
    </div>
  );
}

function AdminNavItem({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 rounded-lg hover:bg-primary-50 hover:text-primary-800 transition-colors"
    >
      {label}
    </a>
  );
}