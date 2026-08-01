import React, { createContext, useContext, useState } from 'react';
import { CheckCircle2, AlertCircle, Info, X, AlertTriangle, AlertOctagon, RotateCcw } from 'lucide-react';

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'info', actionOptions = null) => {
    const id = Date.now();
    const newToast = {
      id,
      message,
      type,
      actionLabel: actionOptions?.label,
      onAction: actionOptions?.onClick,
    };

    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto p-4 rounded-2xl border shadow-2xl flex flex-col gap-2 text-xs font-medium backdrop-blur-xl animate-in slide-in-from-bottom-4 relative overflow-hidden ${
              toast.type === 'success'
                ? 'bg-emerald-950/95 text-emerald-300 border-emerald-500/30'
                : toast.type === 'error' || toast.type === 'danger'
                ? 'bg-rose-950/95 text-rose-300 border-rose-500/30'
                : toast.type === 'warning'
                ? 'bg-amber-950/95 text-amber-300 border-amber-500/30'
                : toast.type === 'emergency'
                ? 'bg-red-950/95 text-red-100 border-red-500/60 ring-2 ring-red-500/50'
                : 'bg-gray-900/95 text-gray-200 border-white/15'
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                {toast.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : toast.type === 'error' || toast.type === 'danger' ? (
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                ) : toast.type === 'warning' ? (
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                ) : toast.type === 'emergency' ? (
                  <AlertOctagon className="w-4 h-4 text-rose-400 shrink-0 animate-pulse" />
                ) : (
                  <Info className="w-4 h-4 text-blue-400 shrink-0" />
                )}
                <span className="leading-snug">{toast.message}</span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {toast.onAction && (
                  <button
                    onClick={() => {
                      toast.onAction();
                      removeToast(toast.id);
                    }}
                    className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-[11px] font-bold text-white flex items-center gap-1"
                  >
                    <RotateCcw className="w-3 h-3" /> {toast.actionLabel || 'Undo'}
                  </button>
                )}
                <button onClick={() => removeToast(toast.id)} className="text-gray-400 hover:text-white p-0.5">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Auto-dismiss Progress Bar */}
            <div className="w-full bg-white/10 h-0.5 rounded-full overflow-hidden">
              <div className="bg-white/40 h-full animate-[shrink_4s_linear_forwards]" />
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    return { addToast: (msg, type) => console.log(`[Toast Fallback - ${type || 'info'}]:`, msg) };
  }
  return context;
};
