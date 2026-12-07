import { useEffect } from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';
import { cn } from '../../utils/helpers.js';

const Toast = ({ message, type = 'info', onClose, duration = 3500 }) => {
  useEffect(() => {
    if (!message || !duration) return undefined;
    const t = setTimeout(() => onClose?.(), duration);
    return () => clearTimeout(t);
  }, [message, duration, onClose]);

  if (!message) return null;

  const styles = {
    success: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800',
    warning: 'bg-amber-50 border-amber-200 text-amber-800'
  };

  const Icon = type === 'error' || type === 'warning' ? AlertCircle : CheckCircle2;

  return (
    <div
      className={cn(
        'fixed bottom-6 right-6 z-[110] flex max-w-sm items-start gap-3 rounded-xl border px-4 py-3 text-xs shadow-lg animate-in fade-in slide-in-from-bottom-2',
        styles[type] || styles.info
      )}
      role="status"
    >
      <Icon size={16} className="mt-0.5 shrink-0" />
      <p className="flex-1 font-medium leading-relaxed">{message}</p>
      <button type="button" onClick={onClose} className="shrink-0 opacity-60 hover:opacity-100" aria-label="Dismiss">
        <X size={14} />
      </button>
    </div>
  );
};

export default Toast;
