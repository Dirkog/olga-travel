import { prisma } from '@/lib/db/prisma';
import Link from 'next/link';
import { Plus, Edit, Eye } from 'lucide-react';
import { Button } from '@/components/shared/Button';

/**
 * Список статей в админке
 */
export default async function ArticlesPage() {
  const articles = await prisma.article.findMany({
    orderBy: { createdAt: 'desc' },
    take: 50,
    include: { author: { select: { name: true } } },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-h2 font-display font-semibold text-text">Статьи</h1>
        <Link href="/admin/articles/new">
          <Button leftIcon={<Plus className="w-4 h-4" />}>Написать статью</Button>
        </Link>
      </div>

      {articles.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-card p-12 text-center">
          <p className="text-gray-400 text-lg mb-4">Статей пока нет</p>
          <Link href="/admin/articles/new">
            <Button variant="outline" leftIcon={<Plus className="w-4 h-4" />}>
              Написать первую статью
            </Button>
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">Заголовок</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">Категория</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">Автор</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">Статус</th>
                <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">Действия</th>
              </tr>
            </thead>
            <tbody>
              {articles.map((article) => {
                const title = (article.title as Record<string, string>)?.ru || article.slug;
                return (
                  <tr key={article.id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <p className="font-medium text-text">{title}</p>
                      <p className="text-sm text-gray-400">{article.slug}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex px-2.5 py-1 text-xs font-medium rounded-full bg-primary-100 text-primary-800">
                        {article.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{article.author?.name || '—'}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-full ${
                        article.status === 'PUBLISHED'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {article.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link href={`/admin/articles/${article.id}`}>
                          <Button variant="ghost" size="icon-sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                        </Link>
                        <Link href={`/blog/${article.slug}`} target="_blank">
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