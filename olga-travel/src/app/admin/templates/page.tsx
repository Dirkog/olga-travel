import { prisma } from '@/lib/db/prisma';
import Link from 'next/link';
import { Plus, Copy, Settings } from 'lucide-react';
import { Button } from '@/components/shared/Button';

/**
 * Библиотека шаблонов в админке
 */
export default async function TemplatesPage() {
  const templates = await prisma.template.findMany({
    orderBy: { createdAt: 'desc' },
  });

  const grouped = {
    PAGE: templates.filter((t) => t.type === 'PAGE'),
    ARTICLE: templates.filter((t) => t.type === 'ARTICLE'),
    TOUR_CARD: templates.filter((t) => t.type === 'TOUR_CARD'),
    HERO: templates.filter((t) => t.type === 'HERO'),
  };

  const typeLabels: Record<string, string> = {
    PAGE: 'Страницы',
    ARTICLE: 'Статьи',
    TOUR_CARD: 'Карточки туров',
    HERO: 'Hero-секции',
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-h2 font-display font-semibold text-text">Шаблоны</h1>
        <Link href="/admin/templates/new">
          <Button leftIcon={<Plus className="w-4 h-4" />}>Создать шаблон</Button>
        </Link>
      </div>

      {Object.entries(grouped).map(([type, items]) => (
        <div key={type} className="mb-8">
          <h2 className="text-h4 font-semibold text-text mb-4">{typeLabels[type]}</h2>

          {items.length === 0 ? (
            <p className="text-gray-400 text-sm mb-4">Нет шаблонов этого типа</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {items.map((template) => (
                <div
                  key={template.id}
                  className="bg-white rounded-2xl shadow-card overflow-hidden hover:shadow-card-hover transition-shadow"
                >
                  {/* Превью */}
                  <div className="aspect-video bg-gradient-to-br from-primary-50 to-secondary-50 flex items-center justify-center">
                    {template.thumbnail ? (
                      <img
                        src={template.thumbnail}
                        alt={template.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-4xl">🎨</span>
                    )}
                  </div>

                  {/* Информация */}
                  <div className="p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-medium text-text">{template.name}</h3>
                        <p className="text-xs text-gray-400 mt-0.5">{template.slug}</p>
                      </div>
                      {template.isDefault && (
                        <span className="text-xs bg-primary-100 text-primary-800 px-2 py-0.5 rounded-full">
                          По умолчанию
                        </span>
                      )}
                    </div>

                    {template.description && (
                      <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                        {template.description}
                      </p>
                    )}

                    {/* Действия */}
                    <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-100">
                      <Link href={`/admin/templates/${template.id}`} className="flex-1">
                        <Button variant="ghost" size="sm" fullWidth>
                          <Settings className="w-3.5 h-3.5 mr-1" />
                          Настроить
                        </Button>
                      </Link>
                      <Button variant="ghost" size="icon-sm">
                        <Copy className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}