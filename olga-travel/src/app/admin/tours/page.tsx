import { prisma } from '@/lib/db/prisma';
import Link from 'next/link';
import { Plus, Edit, Trash2, Eye } from 'lucide-react';
import { Button } from '@/components/shared/Button';

/**
 * Список туров в админке
 */
export default async function ToursPage() {
  const tours = await prisma.tour.findMany({
    orderBy: { createdAt: 'desc' },
    take: 50,
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-h2 font-display font-semibold text-text">Туры</h1>
        <Link href="/admin/tours/new">
          <Button leftIcon={<Plus className="w-4 h-4" />}>Создать тур</Button>
        </Link>
      </div>

      {tours.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-card p-12 text-center">
          <p className="text-gray-400 text-lg mb-4">Туров пока нет</p>
          <Link href="/admin/tours/new">
            <Button variant="outline" leftIcon={<Plus className="w-4 h-4" />}>
              Создать первый тур
            </Button>
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">Название</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">Страна</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">Цена</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">Статус</th>
                <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">Действия</th>
              </tr>
            </thead>
            <tbody>
              {tours.map((tour) => {
                const title = (tour.title as Record<string, string>)?.ru || tour.slug;
                return (
                  <tr key={tour.id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <p className="font-medium text-text">{title}</p>
                      <p className="text-sm text-gray-400">{tour.slug}</p>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{tour.country}</td>
                    <td className="px-6 py-4 text-gray-600">
                      {tour.price.toLocaleString('ru-RU')} ₽
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-full ${
                        tour.status === 'PUBLISHED'
                          ? 'bg-green-100 text-green-800'
                          : tour.status === 'DRAFT'
                          ? 'bg-gray-100 text-gray-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {tour.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link href={`/admin/tours/${tour.id}`}>
                          <Button variant="ghost" size="icon-sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                        </Link>
                        <Link href={`/tours/${tour.slug}`} target="_blank">
                          <Button variant="ghost" size="icon-sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </Link>
                      </div>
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