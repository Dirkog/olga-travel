-- Начальная миграция — создание всех таблиц
-- Сгенерировано Prisma + ручные доработки

-- Включаем расширения
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm"; -- Для полнотекстового поиска

-- Таблица пользователей
CREATE TABLE "users" (
    "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "email" TEXT NOT NULL UNIQUE,
    "password_hash" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'ADMIN',
    "avatar" TEXT,
    "totp_secret" TEXT,
    "totp_enabled" BOOLEAN NOT NULL DEFAULT false,
    "last_login_at" TIMESTAMPTZ,
    "login_attempts" INTEGER NOT NULL DEFAULT 0,
    "locked_until" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Таблица сессий
CREATE TABLE "sessions" (
    "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "user_id" UUID NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
    "token" TEXT NOT NULL UNIQUE,
    "refresh_token" TEXT UNIQUE,
    "ip" TEXT,
    "user_agent" TEXT,
    "expires_at" TIMESTAMPTZ NOT NULL,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Лог входов
CREATE TABLE "login_logs" (
    "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "user_id" UUID REFERENCES "users"("id") ON DELETE SET NULL,
    "email" TEXT NOT NULL,
    "ip" TEXT,
    "user_agent" TEXT,
    "success" BOOLEAN NOT NULL,
    "reason" TEXT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX "login_logs_user_id_idx" ON "login_logs"("user_id");
CREATE INDEX "login_logs_created_at_idx" ON "login_logs"("created_at");

-- Таблица шаблонов
CREATE TABLE "templates" (
    "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL UNIQUE,
    "type" TEXT NOT NULL,
    "description" TEXT,
    "thumbnail" TEXT,
    "config" JSONB NOT NULL DEFAULT '{}',
    "styles" JSONB NOT NULL DEFAULT '{}',
    "is_default" BOOLEAN NOT NULL DEFAULT false,
    "is_custom" BOOLEAN NOT NULL DEFAULT false,
    "parent_id" UUID,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX "templates_type_idx" ON "templates"("type");
CREATE INDEX "templates_is_default_idx" ON "templates"("is_default");

-- Версии шаблонов
CREATE TABLE "template_versions" (
    "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "template_id" UUID NOT NULL REFERENCES "templates"("id") ON DELETE CASCADE,
    "version" INTEGER NOT NULL,
    "config" JSONB NOT NULL DEFAULT '{}',
    "styles" JSONB NOT NULL DEFAULT '{}',
    "comment" TEXT,
    "created_by" UUID,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE("template_id", "version")
);

-- Таблица туров
CREATE TABLE "tours" (
    "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "slug" TEXT NOT NULL UNIQUE,
    "title" JSONB NOT NULL DEFAULT '{}',
    "subtitle" JSONB,
    "description" JSONB NOT NULL DEFAULT '{}',
    "excerpt" JSONB,
    "country" TEXT NOT NULL,
    "city" TEXT,
    "type" TEXT[] NOT NULL DEFAULT '{}',
    "start_date" TIMESTAMPTZ,
    "end_date" TIMESTAMPTZ,
    "duration" INTEGER NOT NULL,
    "price" DECIMAL(12,2) NOT NULL,
    "old_price" DECIMAL(12,2),
    "currency" TEXT NOT NULL DEFAULT 'RUB',
    "included" JSONB NOT NULL DEFAULT '{}',
    "excluded" JSONB,
    "program" JSONB,
    "what_to_take" JSONB,
    "difficulty" INTEGER NOT NULL DEFAULT 1,
    "group_type" TEXT NOT NULL DEFAULT 'BOTH',
    "max_people" INTEGER,
    "images" TEXT[] NOT NULL DEFAULT '{}',
    "video" TEXT,
    "rating" REAL NOT NULL DEFAULT 0,
    "reviews_count" INTEGER NOT NULL DEFAULT 0,
    "is_hot" BOOLEAN NOT NULL DEFAULT false,
    "is_new" BOOLEAN NOT NULL DEFAULT false,
    "is_premium" BOOLEAN NOT NULL DEFAULT false,
    "is_best_seller" BOOLEAN NOT NULL DEFAULT false,
    "template_id" UUID REFERENCES "templates"("id") ON DELETE SET NULL,
    "status" TEXT NOT NULL DEFAULT 'DRAFT',
    "views" INTEGER NOT NULL DEFAULT 0,
    "published_at" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX "tours_status_published_at_idx" ON "tours"("status", "published_at");
CREATE INDEX "tours_country_idx" ON "tours"("country");
CREATE INDEX "tours_type_idx" ON "tours" USING GIN("type");
CREATE INDEX "tours_badges_idx" ON "tours"("is_hot", "is_new", "is_premium");
CREATE INDEX "tours_price_idx" ON "tours"("price");
CREATE INDEX "tours_created_at_idx" ON "tours"("created_at");

-- Таблица статей
CREATE TABLE "articles" (
    "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "slug" TEXT NOT NULL UNIQUE,
    "title" JSONB NOT NULL DEFAULT '{}',
    "subtitle" JSONB,
    "excerpt" JSONB,
    "content" JSONB NOT NULL DEFAULT '{}',
    "cover_image" TEXT,
    "category" TEXT NOT NULL,
    "tags" TEXT[] NOT NULL DEFAULT '{}',
    "template_id" UUID REFERENCES "templates"("id") ON DELETE SET NULL,
    "author_id" UUID NOT NULL REFERENCES "users"("id"),
    "status" TEXT NOT NULL DEFAULT 'DRAFT',
    "published_at" TIMESTAMPTZ,
    "scheduled_at" TIMESTAMPTZ,
    "views" INTEGER NOT NULL DEFAULT 0,
    "read_time" INTEGER,
    "allow_comments" BOOLEAN NOT NULL DEFAULT true,
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX "articles_status_published_at_idx" ON "articles"("status", "published_at");
CREATE INDEX "articles_category_idx" ON "articles"("category");
CREATE INDEX "articles_author_id_idx" ON "articles"("author_id");
CREATE INDEX "articles_featured_idx" ON "articles"("featured");
CREATE INDEX "articles_created_at_idx" ON "articles"("created_at");

-- Связь статья-тур
CREATE TABLE "article_tours" (
    "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "article_id" UUID NOT NULL REFERENCES "articles"("id") ON DELETE CASCADE,
    "tour_id" UUID NOT NULL REFERENCES "tours"("id") ON DELETE CASCADE,
    "position" INTEGER NOT NULL DEFAULT 0,
    UNIQUE("article_id", "tour_id")
);

-- Таблица страниц
CREATE TABLE "pages" (
    "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "slug" TEXT NOT NULL UNIQUE,
    "title" JSONB NOT NULL DEFAULT '{}',
    "content" JSONB NOT NULL DEFAULT '[]',
    "template_id" UUID REFERENCES "templates"("id") ON DELETE SET NULL,
    "is_system" BOOLEAN NOT NULL DEFAULT false,
    "status" TEXT NOT NULL DEFAULT 'DRAFT',
    "views" INTEGER NOT NULL DEFAULT 0,
    "published_at" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX "pages_status_idx" ON "pages"("status");
CREATE INDEX "pages_is_system_idx" ON "pages"("is_system");

-- Таблица SEO
CREATE TABLE "seo" (
    "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "meta_title" JSONB NOT NULL DEFAULT '{}',
    "meta_description" JSONB NOT NULL DEFAULT '{}',
    "keywords" JSONB,
    "og_image" TEXT,
    "og_type" TEXT,
    "canonical" TEXT,
    "no_index" BOOLEAN NOT NULL DEFAULT false,
    "tour_id" UUID UNIQUE REFERENCES "tours"("id") ON DELETE CASCADE,
    "article_id" UUID UNIQUE REFERENCES "articles"("id") ON DELETE CASCADE,
    "page_id" UUID UNIQUE REFERENCES "pages"("id") ON DELETE CASCADE
);

-- Таблица заявок
CREATE TABLE "bookings" (
    "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "name" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "email" TEXT,
    "contact_method" TEXT NOT NULL DEFAULT 'whatsapp',
    "country" TEXT,
    "dates" TEXT,
    "people" INTEGER,
    "budget" TEXT,
    "comment" TEXT,
    "tour_id" UUID REFERENCES "tours"("id") ON DELETE SET NULL,
    "status" TEXT NOT NULL DEFAULT 'NEW',
    "notes" TEXT,
    "exported_at" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX "bookings_status_idx" ON "bookings"("status");
CREATE INDEX "bookings_tour_id_idx" ON "bookings"("tour_id");
CREATE INDEX "bookings_created_at_idx" ON "bookings"("created_at");

-- Таблица отзывов
CREATE TABLE "reviews" (
    "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "name" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "rating" INTEGER NOT NULL CHECK("rating" >= 1 AND "rating" <= 5),
    "photo" TEXT,
    "tour_id" UUID REFERENCES "tours"("id") ON DELETE CASCADE,
    "is_approved" BOOLEAN NOT NULL DEFAULT false,
    "is_manual" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX "reviews_tour_id_idx" ON "reviews"("tour_id");
CREATE INDEX "reviews_is_approved_idx" ON "reviews"("is_approved");
CREATE INDEX "reviews_rating_idx" ON "reviews"("rating");

-- Таблица медиа
CREATE TABLE "media" (
    "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "filename" TEXT NOT NULL,
    "original_name" TEXT NOT NULL,
    "mime_type" TEXT NOT NULL,
    "size" INTEGER NOT NULL,
    "width" INTEGER,
    "height" INTEGER,
    "url" TEXT NOT NULL,
    "thumbnail" TEXT,
    "alt" JSONB,
    "folder" TEXT NOT NULL DEFAULT 'uploads',
    "uploaded_by" UUID,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX "media_folder_idx" ON "media"("folder");
CREATE INDEX "media_mime_type_idx" ON "media"("mime_type");
CREATE INDEX "media_created_at_idx" ON "media"("created_at");

-- Таблица настроек сайта
CREATE TABLE "site_settings" (
    "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "site_name" JSONB NOT NULL DEFAULT '{}',
    "description" JSONB NOT NULL DEFAULT '{}',
    "logo" TEXT,
    "logo_white" TEXT,
    "favicon" TEXT,
    "default_template_id" UUID,
    "contacts" JSONB NOT NULL DEFAULT '{}',
    "seo" JSONB NOT NULL DEFAULT '{}',
    "languages" TEXT[] NOT NULL DEFAULT '{ru,en,zh,de}',
    "default_language" TEXT NOT NULL DEFAULT 'ru',
    "notifications" JSONB NOT NULL DEFAULT '{}',
    "security" JSONB NOT NULL DEFAULT '{}',
    "analytics" JSONB NOT NULL DEFAULT '{}',
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Таблица переводов
CREATE TABLE "translations" (
    "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "key" TEXT NOT NULL,
    "namespace" TEXT NOT NULL DEFAULT 'common',
    "language" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE("key", "namespace", "language")
);

CREATE INDEX "translations_language_idx" ON "translations"("language");
CREATE INDEX "translations_namespace_idx" ON "translations"("namespace");

-- Таблица аналитики
CREATE TABLE "analytics_events" (
    "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "type" TEXT NOT NULL,
    "session_id" UUID,
    "user_id" UUID,
    "path" TEXT,
    "referrer" TEXT,
    "user_agent" TEXT,
    "ip" INET,
    "country" TEXT,
    "city" TEXT,
    "device" TEXT,
    "browser" TEXT,
    "os" TEXT,
    "meta" JSONB,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX "analytics_events_type_idx" ON "analytics_events"("type");
CREATE INDEX "analytics_events_path_idx" ON "analytics_events"("path");
CREATE INDEX "analytics_events_created_at_idx" ON "analytics_events"("created_at");
CREATE INDEX "analytics_events_session_id_idx" ON "analytics_events"("session_id");

-- A/B тесты
CREATE TABLE "ab_tests" (
    "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL UNIQUE,
    "description" TEXT,
    "status" TEXT NOT NULL DEFAULT 'DRAFT',
    "start_date" TIMESTAMPTZ,
    "end_date" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE "ab_test_variants" (
    "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "test_id" UUID NOT NULL REFERENCES "ab_tests"("id") ON DELETE CASCADE,
    "name" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "weight" INTEGER NOT NULL DEFAULT 50,
    "config" JSONB NOT NULL DEFAULT '{}',
    "impressions" INTEGER NOT NULL DEFAULT 0,
    "conversions" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE("test_id", "key")
);

-- Триггер для автоматического обновления updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Применяем триггер ко всем таблицам с updated_at
DO $$
DECLARE
    t TEXT;
BEGIN
    FOR t IN
        SELECT table_name FROM information_schema.columns
        WHERE column_name = 'updated_at' AND table_schema = 'public'
    LOOP
        EXECUTE format('CREATE TRIGGER trigger_update_%s_updated_at
            BEFORE UPDATE ON %I
            FOR EACH ROW EXECUTE FUNCTION update_updated_at_column()',
            t, t);
    END LOOP;
END $$;

-- Полнотекстовый поиск по турам
CREATE INDEX "tours_title_search_idx" ON "tours"
    USING GIN(to_tsvector('simple', COALESCE(title->>'ru', '') || ' ' || COALESCE(title->>'en', '')));

-- Полнотекстовый поиск по статьям
CREATE INDEX "articles_title_search_idx" ON "articles"
    USING GIN(to_tsvector('simple', COALESCE(title->>'ru', '') || ' ' || COALESCE(title->>'en', '')));