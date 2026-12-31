import { useMemo, useState } from 'react';
import { Search, Star, X } from 'lucide-react';
import { CATEGORIES, getCategoryById, VOCABULARY } from '../../data/vocabulary';
import { useKindi } from '../../hooks/useKindi';
import type { CategoryId } from '../../types';

export function DictionaryView() {
  const { user, communityWords, tr } = useKindi();
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryId | 'all'>('all');

  const results = useMemo(() => {
    const base = VOCABULARY.map((w) => ({
      id: `base-${w.id}`,
      inga: w.inga,
      spanish: w.spanish,
      category: w.category,
      difficulty: w.difficulty as number | undefined,
      isComm: false,
    }));

    const comm = communityWords.map((w) => ({
      id: `comm-${w.id}`,
      inga: w.inga,
      spanish: w.spanish,
      category: w.category,
      difficulty: undefined as number | undefined,
      isComm: true,
    }));

    let combined = [...base, ...comm];
    if (activeCategory !== 'all') {
      combined = combined.filter((w) => w.category === activeCategory);
    }

    const q = query.trim().toLowerCase();
    if (q) {
      combined = combined.filter(
        (w) => w.inga.toLowerCase().includes(q) || w.spanish.toLowerCase().includes(q),
      );
    }

    return combined;
  }, [activeCategory, communityWords, query]);

  return (
    <div className="animate-fade-in space-y-4 pb-4">
      <div>
        <h2 className="text-2xl font-extrabold text-text">{tr('dict_title')}</h2>
        <div className="relative mt-3">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tr('dict_search_placeholder')}
            className="w-full rounded-2xl border border-border bg-surface py-3 pr-10 pl-10 text-sm text-text outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-muted hover:text-text"
              aria-label="Limpiar búsqueda"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category chips */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setActiveCategory('all')}
          className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
            activeCategory === 'all'
              ? 'border-primary bg-primary text-primary-fg'
              : 'border-border bg-surface text-muted hover:text-text'
          }`}
        >
          {tr('all')}
        </button>

        {CATEGORIES.map((c) => {
          const active = activeCategory === c.id;
          const label = user.lang === 'inga' ? c.name_inga : c.name_es;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setActiveCategory(c.id)}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                active ? 'border-transparent text-white' : 'border-border bg-surface text-text'
              }`}
              style={active ? { backgroundColor: c.color } : undefined}
            >
              {c.icon} {label}
            </button>
          );
        })}
      </div>

      <div className="text-xs font-semibold text-muted">
        {results.length} {tr('dict_count_label')}
      </div>

      {results.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-border bg-surface p-10 text-center">
          <div className="mb-2 text-4xl">🔍</div>
          <p className="text-sm font-medium text-muted">{tr('dict_no_results')}</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {results.map((word) => {
            const cat = getCategoryById(word.category);
            return (
              <div
                key={word.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-4"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="truncate font-[family-name:var(--font-heading)] text-lg font-extrabold text-primary">
                      {word.inga}
                    </span>
                    {word.isComm && (
                      <span className="rounded-full bg-xp-soft px-2 py-0.5 text-[10px] font-bold text-xp-fg">
                        {tr('dict_community_badge')}
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-text">{word.spanish}</div>
                </div>

                <div className="flex shrink-0 flex-col items-end gap-1.5">
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-xl text-base"
                    style={{ backgroundColor: `${cat.color}1A` }}
                    title={user.lang === 'inga' ? cat.name_inga : cat.name_es}
                  >
                    {cat.icon}
                  </span>
                  {word.difficulty !== undefined && (
                    <div className="flex items-center gap-0.5 text-xp">
                      {Array.from({ length: word.difficulty }, (_, i) => (
                        <Star key={i} className="h-3 w-3 fill-current" />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
