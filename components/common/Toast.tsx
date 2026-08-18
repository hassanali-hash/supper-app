'use client';

import React from 'react';
import { useAppState } from '@/lib/state-context';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function ToastContainer() {
  const { toasts, removeToast } = useAppState();

  return (
    <div id="toast-container" className="fixed bottom-4 right-4 z-[9999] flex flex-col gap-2 pointer-events-none max-w-sm w-full px-3">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className={`pointer-events-auto flex items-start gap-3 p-3.5 rounded-xl border shadow-xl backdrop-blur-md transition-all ${
              t.type === 'success'
                ? 'bg-neutral-900/95 border-emerald-500/40 text-neutral-100 shadow-emerald-950/20'
                : t.type === 'error'
                ? 'bg-neutral-900/95 border-rose-500/40 text-neutral-100 shadow-rose-950/20'
                : t.type === 'warning'
                ? 'bg-neutral-900/95 border-amber-500/40 text-neutral-100 shadow-amber-950/20'
                : 'bg-neutral-900/95 border-blue-500/40 text-neutral-100 shadow-blue-950/20'
            }`}
          >
            <div className="mt-0.5 shrink-0">
              {t.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
              {t.type === 'error' && <AlertCircle className="w-5 h-5 text-rose-400" />}
              {t.type === 'warning' && <AlertTriangle className="w-5 h-5 text-amber-400" />}
              {t.type === 'info' && <Info className="w-5 h-5 text-blue-400" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-white tracking-tight">{t.title}</p>
              <p className="text-xs text-neutral-300 mt-0.5 line-clamp-2 leading-relaxed">{t.message}</p>
            </div>
            <button
              id={`toast-close-${t.id}`}
              onClick={() => removeToast(t.id)}
              className="text-neutral-400 hover:text-white p-1 rounded-md transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
