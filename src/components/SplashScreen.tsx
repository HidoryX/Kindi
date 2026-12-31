import { WifiOff, Users } from 'lucide-react';
import { useKindi } from '../hooks/useKindi';

interface SplashScreenProps {
  onStart: () => void;
}

export function SplashScreen({ onStart }: SplashScreenProps) {
  const { tr } = useKindi();

  return (
    <div
      className="flex min-h-dvh flex-col items-center justify-between bg-bg px-6 py-12"
      style={{ paddingTop: 'calc(var(--safe-top) + 3rem)', paddingBottom: 'calc(var(--safe-bottom) + 2.5rem)' }}
    >
      <div />

      <div className="animate-fade-in flex max-w-xs flex-col items-center text-center">
        <div className="mb-6 flex h-28 w-28 items-center justify-center rounded-[2rem] bg-white p-3 shadow-lg ring-1 ring-border">
          <img src="/logo.jpg" alt="Kindi" className="h-full w-full object-contain" />
        </div>
        <h1 className="mb-2 text-4xl font-extrabold text-text">{tr('welcome_title')}</h1>
        <p className="mb-6 text-sm leading-relaxed text-muted">{tr('welcome_desc')}</p>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
            <WifiOff className="h-3.5 w-3.5" />
            {tr('welcome_pill_offline')}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-xp-soft px-3 py-1 text-xs font-semibold text-xp-fg">
            <Users className="h-3.5 w-3.5" />
            {tr('welcome_pill_community')}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onStart}
        className="btn-tactile w-full max-w-xs rounded-2xl bg-primary px-6 py-4 text-base font-bold text-primary-fg hover:bg-primary-hover"
      >
        {tr('start')}
      </button>
    </div>
  );
}
