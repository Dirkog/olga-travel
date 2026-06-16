'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import { Button } from '@/components/shared/Button';

/**
 * Глобальный компонент ошибки (500)
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Логирование ошибки
    console.error('Global error:', error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-md"
      >
        {/* Иконка */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="mx-auto w-20 h-20 rounded-full bg-red-50 flex items-center justify-center mb-6"
        >
          <AlertTriangle className="w-10 h-10 text-error" />
        </motion.div>

        {/* Заголовок */}
        <h1 className="text-h2 font-display font-semibold text-text mb-3">
          Что-то пошло не так
        </h1>

        {/* Описание */}
        <p className="text-body text-gray-500 mb-8">
          Произошла непредвиденная ошибка. Пожалуйста, попробуйте обновить страницу
          или вернитесь на главную.
        </p>

        {/* Кнопки */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            variant="primary"
            leftIcon={<RefreshCw className="w-4 h-4" />}
            onClick={reset}
          >
            Попробовать снова
          </Button>
          <Button
            variant="outline"
            leftIcon={<Home className="w-4 h-4" />}
            onClick={() => (window.location.href = '/')}
          >
            На главную
          </Button>
        </div>

        {/* Код ошибки (для отладки) */}
        {error.digest && (
          <p className="mt-8 text-xs text-gray-400 font-mono">
            Код ошибки: {error.digest}
          </p>
        )}
      </motion.div>
    </div>
  );
}