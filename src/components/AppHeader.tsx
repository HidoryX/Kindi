import { Flame, Heart, Zap } from 'lucide-react';
import { useKindi } from '../hooks/useKindi';

export function AppHeader() {
  const { user } = useKindi();

  return (
    <header
      className="sticky top-0 z-30 border-b border-border bg-surface/90 backdrop-blur-md"
      style={{ paddingTop: 'var(--safe-top)' }}
    >
      <div className="mx-auto flex h-15 max-w-md items-center justify-between px-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-white ring-1 ring-border">
            <img src="/logo.jpg" alt="Kindi" className="h-8 w-8 object-contain" />
          </div>
          <span className="font-[family-name:var(--font-heading)] text-lg font-extrabold tracking-tight text-text">
            Kindi
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-full bg-xp-soft px-2.5 py-1 text-xs font-bold text-xp-fg">
            <Zap className="h-3.5 w-3.5 fill-current" />
            <span>{user.xp}</span>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-streak-soft px-2.5 py-1 text-xs font-bold text-streak">
            <Flame className="h-3.5 w-3.5 fill-current" />
            <span>{user.streak}</span>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-danger-soft px-2.5 py-1 text-xs font-bold text-danger">
            <Heart className="h-3.5 w-3.5 fill-current" />
            <span>{user.hearts}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
