import { BookOpen, Globe2, GraduationCap, UserRound } from 'lucide-react';
import { useKindi } from '../hooks/useKindi';
import { hapticLight } from '../lib/native';
import type { AppRoute } from '../types';

interface BottomNavProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

const NAV_ITEMS: Array<{ route: AppRoute; icon: typeof GraduationCap; labelKey: 'nav_lessons' | 'nav_community' | 'nav_dictionary' | 'nav_profile' }> = [
  { route: 'lessons', icon: GraduationCap, labelKey: 'nav_lessons' },
  { route: 'community', icon: Globe2, labelKey: 'nav_community' },
  { route: 'dictionary', icon: BookOpen, labelKey: 'nav_dictionary' },
  { route: 'profile', icon: UserRound, labelKey: 'nav_profile' },
];

export function BottomNav({ activeRoute, onNavigate }: BottomNavProps) {
  const { tr } = useKindi();

  return (
    <nav
      className="fixed right-0 bottom-0 left-0 z-30 border-t border-border bg-surface/95 backdrop-blur-md"
      style={{ paddingBottom: 'var(--safe-bottom)' }}
    >
      <div className="mx-auto grid h-16 max-w-md grid-cols-4 px-2">
        {NAV_ITEMS.map(({ route, icon: Icon, labelKey }) => {
          const isActive = activeRoute === route;
          return (
            <button
              key={route}
              type="button"
              onClick={() => {
                void hapticLight();
                onNavigate(route);
              }}
              className={`flex flex-col items-center justify-center gap-0.5 rounded-xl transition-colors ${
                isActive ? 'text-primary' : 'text-muted hover:text-text'
              }`}
            >
              <span
                className={`flex h-8 w-12 items-center justify-center rounded-full transition-colors ${
                  isActive ? 'bg-primary-soft' : ''
                }`}
              >
                <Icon className={`h-5 w-5 ${isActive ? 'stroke-[2.5]' : 'stroke-[1.9]'}`} />
              </span>
              <span className="text-[11px] font-semibold">{tr(labelKey)}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
