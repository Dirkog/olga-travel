import { prisma } from '@/lib/db/prisma';
import { formatDate } from '@/lib/utils/format/date';

/**
 * Список заявок в админке
 */
export default async function BookingsPage() {
  const bookings = await prisma.booking.findMany({
    orderBy: { createdAt: 'desc' },
    take: 100,
    include: { tour: { select: { title: true, slug: true } } },
  });

  const statusLabels: Record<string, { label: string; color: string }> = {
    NEW: { label: 'Новая', color: 'bg-blue-100 text-blue-800' },
    IN_PROGRESS: { label: 'В работе', color: 'bg-yellow-100 text-yellow-800' },
    COMPLETED: { label: 'Обработана', color: 'bg-green-100 text-green-800' },
    ARCHIVED: { label: 'Архив', color: 'bg-gray-100 text-gray-800' },
  };

  return (
    <div>
      <h1 className="text-h2 font-display font-semibold text-text mb-8">Заявки</h1>

      {bookings.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-card p-12 text-center">
          <p className="text-gray-400 text-lg">
            Заявок пока нет. Они появятся, когда клиенты начнут отправлять формы.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">Имя</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">Контакты</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">Тур</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">Дата</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">Статус</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => {
                const status = statusLabels[booking.status] || statusLabels.NEW;
                return (
                  <tr key={booking.id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <p className="font-medium text-text">{booking.name}</p>
                      {booking.comment && (
                        <p className="text-sm text-gray-400 truncate max-w-xs">{booking.comment}</p>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-600">{booking.phone}</p>
                      {booking.email && (
                        <p className="text-sm text-gray-400">{booking.email}</p>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {booking.tour
                        ? (booking.tour.title as Record<string, string>)?.ru || booking.tour.slug
                        : booking.country || '—'}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {formatDate(booking.createdAt, 'ru', 'dd MMM yyyy')}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-full ${status.color}`}>
                        {status.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}