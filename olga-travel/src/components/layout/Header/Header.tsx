'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Search, Globe } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import APP_CONFIG from '@/config/app.config';

interface HeaderProps {
  lang: string;
}

/**
 * Компонент Header (шапка сайта)
 * Стеклянный эффект при скролле, мультиязычность, поиск
 */
export default function Header({ lang }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  // Отслеживание скролла
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Закрытие мобильного меню при ресайзе
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const prefix = lang === 'ru' ? '' : `/${lang}`;

  const navItems = [
    { label: lang === 'ru' ? 'Туры' : lang === 'en' ? 'Tours' : lang === 'zh' ? '旅游' : 'Touren', href: `${prefix}/tours` },
    { label: lang === 'ru' ? 'Статьи' : lang === 'en' ? 'Blog' : lang === 'zh' ? '文章' : 'Blog', href: `${prefix}/blog` },
    { label: lang === 'ru' ? 'Обо мне' : lang === 'en' ? 'About' : lang === 'zh' ? '关于我' : 'Über mich', href: `${prefix}/about` },
    { label: lang === 'ru' ? 'Контакты' : lang === 'en' ? 'Contacts' : lang === 'zh' ? '联系方式' : 'Kontakte', href: `${prefix}/contacts` },
  ];

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-white/80 backdrop-blur-xl shadow-soft py-3'
            : 'bg-transparent py-5'
        )}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Логотип */}
            <Link href={prefix || '/'} className="flex items-center gap-3 group">
              <div className={cn(
                'w-10 h-10 rounded-xl flex items-center justify-center transition-colors',
                isScrolled ? 'bg-primary-800' : 'bg-white/20 backdrop-blur-sm'
              )}>
                <Globe className={cn('w-5 h-5', isScrolled ? 'text-white' : 'text-white')} />
              </div>
              <div>
                <h1 className={cn(
                  'text-lg font-display font-bold transition-colors',
                  isScrolled ? 'text-primary-800' : 'text-white'
                )}>
                  {APP_CONFIG.name}
                </h1>
              </div>
            </Link>

            {/* Десктопная навигация */}
            <nav className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'text-sm font-medium transition-colors hover:opacity-80',
                    isScrolled ? 'text-text' : 'text-white'
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Действия */}
            <div className="flex items-center gap-3">
              {/* Поиск */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className={cn(
                  'p-2 rounded-lg transition-colors',
                  isScrolled ? 'text-text hover:bg-gray-100' : 'text-white hover:bg-white/10'
                )}
                aria-label="Поиск"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Переключатель языка */}
              <div className="relative">
                <button
                  onClick={() => setIsLangOpen(!isLangOpen)}
                  className={cn(
                    'flex items-center gap-1.5 px-3 py-2 rounded-lg transition-colors',
                    isScrolled ? 'text-text hover:bg-gray-100' : 'text-white hover:bg-white/10'
                  )}
                >
                  <span className="text-sm font-medium uppercase">{lang}</span>
                  <Globe className="w-4 h-4" />
                </button>

                {/* Выпадающее меню языков */}
                <AnimatePresence>
                  {isLangOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute right-0 top-full mt-2 bg-white rounded-xl shadow-strong border border-gray-100 py-2 min-w-[140px]"
                    >
                      {APP_CONFIG.languages.map((language) => (
                        <Link
                          key={language}
                          href={`/${language === 'ru' ? '' : language}`}
                          onClick={() => setIsLangOpen(false)}
                          className={cn(
                            'flex items-center gap-3 px-4 py-2 text-sm hover:bg-gray-50 transition-colors',
                            lang === language ? 'text-primary-800 font-medium' : 'text-text'
                          )}
                        >
                          <span>{APP_CONFIG.locales[language]?.flag}</span>
                          <span>{APP_CONFIG.locales[language]?.name}</span>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Кнопка мобильного меню */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={cn(
                  'lg:hidden p-2 rounded-lg transition-colors',
                  isScrolled ? 'text-text hover:bg-gray-100' : 'text-white hover:bg-white/10'
                )}
                aria-label="Меню"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Мобильное меню */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Меню */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-80 bg-white shadow-strong"
            >
              <div className="p-6 pt-20">
                <nav className="space-y-2">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block px-4 py-3 text-text font-medium rounded-xl hover:bg-primary-50 hover:text-primary-800 transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Модальное окно поиска */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4"
          >
            <div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setIsSearchOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-white rounded-2xl shadow-strong p-6"
            >
              <div className="flex items-center gap-4">
                <Search className="w-5 h-5 text-gray-400 shrink-0" />
                <input
                  type="text"
                  placeholder={lang === 'ru' ? 'Поиск туров и статей...' : 'Search tours and articles...'}
                  className="flex-1 text-lg text-text placeholder:text-gray-400 outline-none bg-transparent"
                  autoFocus
                />
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="p-2 text-gray-400 hover:text-text transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}