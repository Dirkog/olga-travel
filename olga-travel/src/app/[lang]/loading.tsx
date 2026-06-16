'use client';

import { motion } from 'framer-motion';

/**
 * Компонент загрузки для языковых маршрутов
 */
export default function LangLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-12 h-12 border-4 border-primary-200 border-t-primary-800 rounded-full"
        />
        <p className="text-gray-500 text-sm">Загрузка...</p>
      </div>
    </div>
  );
}