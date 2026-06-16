'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/shared/Button';

interface LangErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function LangError({ error, reset }: LangErrorProps) {
  useEffect(() => {
    console.error('Lang route error:', error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-md"
      >
        <div className="mx-auto w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mb-6">
          <AlertTriangle className="w-8 h-8 text-error" />
        </div>
        <h1 className="text-h3 font-display font-semibold text-text mb-3">
          Ошибка
        </h1>
        <p className="text-body text-gray-500 mb-6">
          Произошла ошибка при загрузке страницы. Попробуйте обновить.
        </p>
        <Button variant="primary" leftIcon={<RefreshCw className="w-4 h-4" />} onClick={reset}>
          Обновить
        </Button>
      </motion.div>
    </div>
  );
}