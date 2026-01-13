'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertCircle, X, Info } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info';

interface ToastProps {
  message: string;
  type: ToastType;
  isVisible: boolean;
  onClose: () => void;
}

export default function ToastNotification({ message, type, isVisible, onClose }: ToastProps) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onClose, 5000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  const config = {
    success: { icon: CheckCircle, color: 'bg-green-500', text: 'text-green-50' },
    error: { icon: AlertCircle, color: 'bg-red-500', text: 'text-red-50' },
    info: { icon: Info, color: 'bg-blue-500', text: 'text-blue-50' },
  };

  const Icon = config[type].icon;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 20, x: '-50%' }}
          className={`fixed bottom-8 left-1/2 z-[200] flex items-center p-4 rounded-2xl shadow-2xl min-w-[320px] ${config[type].color} ${config[type].text}`}
        >
          <Icon className="h-6 w-6 mr-3" />
          <p className="flex-1 font-bold text-sm">{message}</p>
          <button onClick={onClose} className="ml-4 p-1 hover:bg-white/20 rounded-lg transition">
            <X className="h-4 w-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
