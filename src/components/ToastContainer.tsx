import { CheckCircle2, Info, XCircle } from 'lucide-react';
import { useKindi } from '../hooks/useKindi';

export function ToastContainer() {
  const { toasts } = useKindi();
  if (toasts.length === 0) return null;

  return (
    <div className="pointer-events-none fixed right-4 left-4 z-50 mx-auto flex max-w-sm flex-col gap-2" style={{ top: 'calc(var(--safe-top) + 4.25rem)' }}>
      {toasts.map((toast) => {
        const toneClasses =
          toast.tone === 'success'
            ? 'border-primary/40 bg-primary text-primary-fg'
            : toast.tone === 'error'
              ? 'border-danger/40 bg-danger text-white'
              : 'border-border bg-surface text-text';

        const Icon = toast.tone === 'success' ? CheckCircle2 : toast.tone === 'error' ? XCircle : Info;

        return (
          <div
            key={toast.id}
            className={`animate-fade-in flex items-center gap-2 rounded-2xl border px-4 py-3 text-sm font-semibold shadow-lg ${toneClasses}`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span>{toast.text}</span>
          </div>
        );
      })}
    </div>
  );
}
