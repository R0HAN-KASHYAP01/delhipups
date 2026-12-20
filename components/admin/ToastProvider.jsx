"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

const ToastContext = createContext(null);

const STYLES = {
  success: { icon: CheckCircle2, accent: "text-sage-700", bar: "bg-sage-500" },
  error: { icon: AlertCircle, accent: "text-brand-700", bar: "bg-brand-600" },
  info: { icon: Info, accent: "text-ink", bar: "bg-ink/40" },
};

const DURATION = { success: 4000, info: 4000, error: 7000 };

function ToastItem({ toast, onDismiss }) {
  const { icon: Icon, accent, bar } = STYLES[toast.type];

  // Each toast removes itself after a few seconds (errors stay longer)
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), DURATION[toast.type]);
    return () => clearTimeout(timer);
  }, [toast.id, toast.type, onDismiss]);

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: 24 }}
      transition={{ duration: 0.2 }}
      role={toast.type === "error" ? "alert" : "status"}
      className="pointer-events-auto relative flex items-start gap-3 overflow-hidden rounded-2xl bg-white py-3 pl-5 pr-3 shadow-lg ring-1 ring-ink/10"
    >
      <span className={`absolute inset-y-0 left-0 w-1.5 ${bar}`} aria-hidden="true" />
      <Icon size={20} className={`mt-0.5 shrink-0 ${accent}`} aria-hidden="true" />
      <p className="flex-1 text-sm text-ink">{toast.message}</p>
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss notification"
        className="rounded-full p-1 text-muted transition hover:bg-cream hover:text-ink"
      >
        <X size={16} aria-hidden="true" />
      </button>
    </motion.li>
  );
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((current) => current.filter((t) => t.id !== id));
  }, []);

  const push = useCallback((type, message) => {
    const id = crypto.randomUUID();
    // Keep at most 4 on screen
    setToasts((current) => [...current.slice(-3), { id, type, message }]);
  }, []);

  const api = useMemo(
    () => ({
      success: (message) => push("success", message),
      error: (message) => push("error", message),
      info: (message) => push("info", message),
    }),
    [push]
  );

  return (
    <ToastContext.Provider value={api}>
      {children}
      <ul
        aria-label="Notifications"
        className="pointer-events-none fixed inset-x-4 bottom-4 z-[70] ml-auto flex max-w-sm flex-col gap-3 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-full"
      >
        <AnimatePresence initial={false}>
          {toasts.map((toast) => (
            <ToastItem key={toast.id} toast={toast} onDismiss={dismiss} />
          ))}
        </AnimatePresence>
      </ul>
    </ToastContext.Provider>
  );
}

// Usage inside any admin client component:
//   const toast = useToast();
//   toast.success("Breed saved.");
//   toast.error("Could not save. Please try again.");
export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used inside <ToastProvider>.");
  }
  return context;
}