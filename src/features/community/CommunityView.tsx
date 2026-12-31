import { useMemo, useState, type FormEvent } from 'react';
import { Eye, PenLine, ThumbsDown, ThumbsUp, Trophy } from 'lucide-react';
import { CATEGORIES, getCategoryById } from '../../data/vocabulary';
import { useKindi } from '../../hooks/useKindi';
import { hapticLight, hapticSuccess } from '../../lib/native';
import type { CategoryId } from '../../types';

type CommunityTab = 'contribute' | 'review' | 'ranking';

export function CommunityView() {
  const { user, communityWords, tr, addCommunityWord, voteCommunityWord, showToast } = useKindi();
  const [tab, setTab] = useState<CommunityTab>('contribute');

  const [inga, setInga] = useState('');
  const [spanish, setSpanish] = useState('');
  const [category, setCategory] = useState<CategoryId | ''>('');
  const [example, setExample] = useState('');

  const sortedWords = useMemo(
    () => [...communityWords].sort((a, b) => b.votes - a.votes),
    [communityWords],
  );

  const ranking = useMemo(() => {
    const map = new Map<string, { name: string; words: number; votes: number }>();
    for (const w of communityWords) {
      const prev = map.get(w.author) ?? { name: w.author, words: 0, votes: 0 };
      prev.words += 1;
      prev.votes += w.votes;
      map.set(w.author, prev);
    }
    return Array.from(map.values())
      .map((entry) => ({ ...entry, score: entry.words * 5 + entry.votes * 2 }))
      .sort((a, b) => b.score - a.score);
  }, [communityWords]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!inga.trim() || !spanish.trim() || !category) {
      showToast(tr('form_fill_required'), 'error');
      return;
    }
    addCommunityWord({ inga, spanish, category, example });
    setInga('');
    setSpanish('');
    setCategory('');
    setExample('');
    void hapticSuccess();
    showToast(tr('word_added'), 'success');
    setTab('review');
  };

  return (
    <div className="animate-fade-in space-y-5 pb-4">
      <div>
        <h2 className="text-2xl font-extrabold text-text">{tr('community_title')}</h2>
        <p className="text-sm text-muted">{tr('community_subtitle')}</p>
        <p className="mt-2 rounded-xl border border-border bg-surface-alt px-3 py-2 text-xs text-muted">
          {tr('community_local_note')}
        </p>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-3 gap-1.5 rounded-2xl border border-border bg-surface-alt p-1.5">
        {([
          { id: 'contribute', label: tr('tab_contribute'), icon: PenLine },
          { id: 'review', label: tr('tab_review'), icon: Eye },
          { id: 'ranking', label: tr('tab_ranking'), icon: Trophy },
        ] as const).map(({ id, label, icon: Icon }) => {
          const active = tab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                void hapticLight();
                setTab(id);
              }}
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition ${
                active ? 'bg-surface text-primary shadow-sm' : 'text-muted hover:text-text'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Contribute Tab */}
      {tab === 'contribute' && (
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-3xl border border-border bg-surface p-5"
        >
          <h3 className="text-lg font-extrabold text-text">{tr('form_new_word')}</h3>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-muted" htmlFor="comm-inga">
              {tr('form_inga_label')} *
            </label>
            <input
              id="comm-inga"
              type="text"
              required
              value={inga}
              onChange={(e) => setInga(e.target.value)}
              placeholder={tr('form_inga_placeholder')}
              className="w-full rounded-xl border border-border bg-bg px-3.5 py-3 text-sm text-text outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-muted" htmlFor="comm-es">
              {tr('form_es_label')} *
            </label>
            <input
              id="comm-es"
              type="text"
              required
              value={spanish}
              onChange={(e) => setSpanish(e.target.value)}
              placeholder={tr('form_es_placeholder')}
              className="w-full rounded-xl border border-border bg-bg px-3.5 py-3 text-sm text-text outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-muted" htmlFor="comm-cat">
              {tr('form_category_label')} *
            </label>
            <select
              id="comm-cat"
              required
              value={category}
              onChange={(e) => setCategory(e.target.value as CategoryId)}
              className="w-full rounded-xl border border-border bg-bg px-3.5 py-3 text-sm text-text outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            >
              <option value="" disabled>
                {tr('form_category_placeholder')}
              </option>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.icon} {user.lang === 'inga' ? c.name_inga : c.name_es}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-muted" htmlFor="comm-ex">
              {tr('form_example_label')}
            </label>
            <textarea
              id="comm-ex"
              rows={2}
              value={example}
              onChange={(e) => setExample(e.target.value)}
              placeholder={tr('form_example_placeholder')}
              className="w-full rounded-xl border border-border bg-bg px-3.5 py-3 text-sm text-text outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <button
            type="submit"
            className="btn-tactile w-full rounded-2xl bg-primary py-3.5 text-sm font-bold text-primary-fg hover:bg-primary-hover"
          >
            {tr('form_submit')}
          </button>
        </form>
      )}

      {/* Review Tab */}
      {tab === 'review' && (
        <div className="space-y-3">
          {sortedWords.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-border bg-surface p-10 text-center">
              <div className="mb-2 text-5xl">🌱</div>
              <h3 className="font-bold text-text">{tr('empty_community_title')}</h3>
              <p className="mt-1 text-xs text-muted">{tr('empty_community_desc')}</p>
            </div>
          ) : (
            sortedWords.map((word) => {
              const cat = getCategoryById(word.category);
              const catName = user.lang === 'inga' ? cat.name_inga : cat.name_es;
              return (
                <div key={word.id} className="rounded-2xl border border-border bg-surface p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-[family-name:var(--font-heading)] text-lg font-extrabold text-primary">
                        {word.inga}
                      </div>
                      <div className="text-sm font-medium text-text">{word.spanish}</div>
                    </div>
                    <span
                      className="shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold"
                      style={{ color: cat.color, backgroundColor: `${cat.color}1A` }}
                    >
                      {cat.icon} {catName}
                    </span>
                  </div>

                  {word.example && (
                    <p className="mt-2.5 rounded-xl bg-surface-alt px-3 py-2 text-xs italic text-muted">
                      “{word.example}”
                    </p>
                  )}

                  <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
                    <span className="text-xs text-muted">
                      {tr('by_author')}: <strong className="text-text">{word.author}</strong>
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          void hapticLight();
                          voteCommunityWord(word.id, 'up');
                          showToast(tr('vote_recorded'), 'success');
                        }}
                        className={`flex h-8 w-8 items-center justify-center rounded-xl border transition ${
                          word.userVote === 'up'
                            ? 'border-primary bg-primary-soft text-primary'
                            : 'border-border bg-surface-alt text-muted hover:text-text'
                        }`}
                        aria-label="Voto positivo"
                      >
                        <ThumbsUp className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-6 text-center text-sm font-bold text-text">
                        {word.votes}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          void hapticLight();
                          voteCommunityWord(word.id, 'down');
                          showToast(tr('vote_recorded'), 'info');
                        }}
                        className={`flex h-8 w-8 items-center justify-center rounded-xl border transition ${
                          word.userVote === 'down'
                            ? 'border-danger bg-danger-soft text-danger'
                            : 'border-border bg-surface-alt text-muted hover:text-text'
                        }`}
                        aria-label="Voto negativo"
                      >
                        <ThumbsDown className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Ranking Tab */}
      {tab === 'ranking' && (
        <div className="rounded-3xl border border-border bg-surface p-5">
          <h3 className="mb-4 text-center text-lg font-extrabold text-xp">
            {tr('top_contributors')}
          </h3>
          {ranking.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted">{tr('empty_ranking_desc')}</p>
          ) : (
            <div className="space-y-3">
              {ranking.map((entry, idx) => (
                <div
                  key={entry.name}
                  className="flex items-center justify-between rounded-2xl bg-surface-alt px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 text-center text-lg font-bold">
                      {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : idx + 1}
                    </span>
                    <div>
                      <div className="text-sm font-bold text-text">{entry.name}</div>
                      <div className="text-xs text-muted">
                        {entry.words} {tr('words_short')}
                      </div>
                    </div>
                  </div>
                  <div className="text-sm font-extrabold text-primary">
                    {entry.score} {tr('points_short')}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
