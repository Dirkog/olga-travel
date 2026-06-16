'use client';

import { motion } from 'framer-motion';
import { Compass, Home, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/shared/Button';

/**
 * Страница 404 — Страница не найдена
 */
export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-warm px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-lg"
      >
        {/* Анимированная иконка */}
        <motion.div
          initial={{ rotate: -10 }}
          animate={{ rotate: 10 }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut',
          }}
          className="mx-auto w-24 h-24 rounded-full bg-primary-50 flex items-center justify-center mb-8"
        >
          <Compass className="w-12 h-12 text-primary-800" />
        </motion.div>

        {/* Код ошибки */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-8xl font-display font-bold text-primary-800/10 mb-4"
        >
          404
        </motion.p>

        {/* Заголовок */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-h2 font-display font-semibold text-text mb-4"
        >
          Страница не найдена
        </motion.h1>

        {/* Описание */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-body text-gray-500 mb-8"
        >
          Запрашиваемая страница не существует или была перемещена.
          Возможно, вы перешли по устаревшей ссылке.
        </motion.p>

        {/* Кнопки */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Button
            variant="primary"
            leftIcon={<Home className="w-4 h-4" />}
            onClick={() => (window.location.href = '/')}
          >
            На главную
          </Button>
          <Button
            variant="outline"
            leftIcon={<ArrowLeft className="w-4 h-4" />}
            onClick={() => window.history.back()}
          >
            Назад
          </Button>
        </motion.div>

        {/* Декоративные элементы */}
        <div className="mt-16 flex items-center justify-center gap-2 text-gray-300">
          <span className="w-2 h-2 rounded-full bg-secondary-300" />
          <span className="w-2 h-2 rounded-full bg-primary-300" />
          <span className="w-2 h-2 rounded-full bg-accent-300" />
        </div>
      </motion.div>
    </div>
  );
}