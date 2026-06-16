import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import APP_CONFIG from '@/config/app.config';

/**
 * GET /api/sitemap
 * Генерация sitemap.xml
 */
export async function GET() {
  try {
    const baseUrl = APP_CONFIG.url;
    const languages = APP_CONFIG.languages;

    // Получаем все опубликованные туры и статьи
    const [tours, articles, pages] = await Promise.all([
      prisma.tour.findMany({
        where: { status: 'PUBLISHED' },
        select: { slug: true, updatedAt: true },
      }),
      prisma.article.findMany({
        where: { status: 'PUBLISHED' },
        select: { slug: true, updatedAt: true },
      }),
      prisma.page.findMany({
        where: { status: 'PUBLISHED', isSystem: false },
        select: { slug: true, updatedAt: true },
      }),
    ]);

    // Генерация XML
    const urls: string[] = [];

    // Главные страницы для каждого языка
    for (const lang of languages) {
      const prefix = lang === 'ru' ? '' : `/${lang}`;
      const lastmod = new Date().toISOString();

      urls.push(`
        <url>
          <loc>${baseUrl}${prefix}/</loc>
          <lastmod>${lastmod}</lastmod>
          <changefreq>daily</changefreq>
          <priority>1.0</priority>
        </url>
      `);

      urls.push(`
        <url>
          <loc>${baseUrl}${prefix}/tours</loc>
          <lastmod>${lastmod}</lastmod>
          <changefreq>daily</changefreq>
          <priority>0.9</priority>
        </url>
      `);

      urls.push(`
        <url>
          <loc>${baseUrl}${prefix}/blog</loc>
          <lastmod>${lastmod}</lastmod>
          <changefreq>weekly</changefreq>
          <priority>0.8</priority>
        </url>
      `);

      urls.push(`
        <url>
          <loc>${baseUrl}${prefix}/about</loc>
          <lastmod>${lastmod}</lastmod>
          <changefreq>monthly</changefreq>
          <priority>0.5</priority>
        </url>
      `);

      urls.push(`
        <url>
          <loc>${baseUrl}${prefix}/contacts</loc>
          <lastmod>${lastmod}</lastmod>
          <changefreq>monthly</changefreq>
          <priority>0.5</priority>
        </url>
      `);
    }

    // Туры
    for (const tour of tours) {
      for (const lang of languages) {
        const prefix = lang === 'ru' ? '' : `/${lang}`;
        urls.push(`
          <url>
            <loc>${baseUrl}${prefix}/tours/${tour.slug}</loc>
            <lastmod>${tour.updatedAt.toISOString()}</lastmod>
            <changefreq>weekly</changefreq>
            <priority>0.7</priority>
          </url>
        `);
      }
    }

    // Статьи
    for (const article of articles) {
      for (const lang of languages) {
        const prefix = lang === 'ru' ? '' : `/${lang}`;
        urls.push(`
          <url>
            <loc>${baseUrl}${prefix}/blog/${article.slug}</loc>
            <lastmod>${article.updatedAt.toISOString()}</lastmod>
            <changefreq>monthly</changefreq>
            <priority>0.6</priority>
          </url>
        `);
      }
    }

    // Кастомные страницы
    for (const page of pages) {
      for (const lang of languages) {
        const prefix = lang === 'ru' ? '' : `/${lang}`;
        urls.push(`
          <url>
            <loc>${baseUrl}${prefix}/${page.slug}</loc>
            <lastmod>${page.updatedAt.toISOString()}</lastmod>
            <changefreq>monthly</changefreq>
            <priority>0.5</priority>
          </url>
        `);
      }
    }

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>`;

    return new NextResponse(sitemap, {
      headers: {
        'Content-Type': 'application/xml',
        'Cache-Control': 'public, max-age=3600, s-maxage=3600',
      },
    });
  } catch (error) {
    console.error('Sitemap generation error:', error);
    return new NextResponse('Error generating sitemap', { status: 500 });
  }
}