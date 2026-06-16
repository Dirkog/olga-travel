import { prisma } from '@/lib/db/prisma';

/**
 * Дашборд админ-панели
 */
export default async function DashboardPage() {
  // Получение статистики
  const [toursCount, articlesCount, bookingsCount, reviewsCount] = await Promise.all([
    prisma.tour.count(),
    prisma.article.count(),
    prisma.booking.count(),
    prisma.review.count({ where: { isApproved: true } }),
  ]);

  const stats = [
    { label: 'Туры', value: toursCount, color: 'bg-primary-100 text-primary-800' },
    { label: 'Статьи', value: articlesCount, color: 'bg-secondary-100 text-secondary-800' },
    { label: 'Заявки', value: bookingsCount, color: 'bg-accent-100 text-accent-800' },
    { label: 'Отзывы', value: reviewsCount, color: 'bg-green-100 text-green-800' },
  ];

  return (
    <div>
      <h1 className="text-h2 font-display font-semibold text-text mb-8">
        Панель управления
      </h1>

      {/* Статистика */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className={`p-6 rounded-2xl ${stat.color}`}
          >
            <p className="text-3xl font-bold">{stat.value}</p>
            <p className="text-sm font-medium mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Последние заявки */}
      <div className="bg-white rounded-2xl shadow-card p-6">
        <h2 className="text-h4 font-semibold text-text mb-4">Последние заявки</h2>
        {bookingsCount === 0 ? (
          <p className="text-gray-400 text-center py-8">
            Заявок пока нет. Они появятся, когда клиенты начнут отправлять формы.
          </p>
        ) : (
          <div className="space-y-3">
            {/* Здесь будет список заявок */}
          </div>
        )}
      </div>

      {/* Быстрые действия */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <a
          href="/admin/tours/new"
          className="p-6 bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-shadow text-center"
        >
          <p className="text-2xl mb-2">➕</p>
          <p className="font-medium text-text">Создать тур</p>
        </a>
        <a
          href="/admin/articles/new"
          className="p-6 bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-shadow text-center"
        >
          <p className="text-2xl mb-2">📝</p>
          <p className="font-medium text-text">Написать статью</p>
        </a>
        <a
          href="/admin/pages/new"
          className="p-6 bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-shadow text-center"
        >
          <p className="text-2xl mb-2">📄</p>
          <p className="font-medium text-text">Создать страницу</p>
        </a>
      </div>
    </div>
  );
}