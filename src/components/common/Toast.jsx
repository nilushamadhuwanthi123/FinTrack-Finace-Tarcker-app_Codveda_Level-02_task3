import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, Trophy, X } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';

const VARIANT_STYLES = {
  success: { icon: CheckCircle2, accent: 'text-emerald-500' },
  achievement: { icon: Trophy, accent: 'text-amber-500' },
  default: { icon: Info, accent: 'text-blue-500' },
};

export default function ToastContainer() {
  const { toasts, dismissToast } = useApp();

  return (
    <div className="fixed bottom-4 right-4 z-[70] flex flex-col gap-2 w-[calc(100%-2rem)] max-w-sm">
      <AnimatePresence>
        {toasts.map((toast) => {
          const { icon: Icon, accent } = VARIANT_STYLES[toast.variant] || VARIANT_STYLES.default;
          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, transition: { duration: 0.2 } }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              className="surface shadow-lg rounded-2xl px-4 py-3 flex items-center gap-3"
              role="status"
            >
              <Icon size={18} className={`shrink-0 ${accent}`} />
              <p className="text-sm flex-1">{toast.message}</p>
              <button
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700/60"
              >
                <X size={14} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
