import { useEffect, useState } from 'react';
import { Check, Heart, Lock, Play, Sparkles } from 'lucide-react';
import { Modal } from '../../components/Modal';
import { LESSONS } from '../../data/lessons';
import { getCategoryById } from '../../data/vocabulary';
import { useKindi } from '../../hooks/useKindi';
import { hapticLight } from '../../lib/native';
import type { AppRoute, Lesson } from '../../types';

interface LessonsViewProps {
  onStartLesson: (lesson: Lesson, recoverHeartMode?: boolean) => void;
  onNavigate: (route: AppRoute) => void;
}

export function LessonsView({ onStartLesson, onNavigate }: LessonsViewProps) {
  const { user, tr, showToast } = useKindi();
  const [slide, setSlide] = useState(0);
  const [previewLesson, setPreviewLesson] = useState<Lesson | null>(null);

  const banners = [
    {
      title: tr('banner_1_title'),
      desc: tr('banner_1_desc'),
      cta: tr('nav_profile'),
      route: 'profile' as AppRoute,
      bg: 'from-emerald-600 to-teal-600',
    },
    {
      title: tr('banner_2_title'),
      desc: tr('banner_2_desc'),
      cta: tr('nav_community'),
      route: 'community' as AppRoute,
      bg: 'from-teal-600 to-sky-700',
    },
    {
      title: tr('banner_3_title'),
      desc: tr('banner_3_desc'),
      cta: tr('nav_dictionary'),
      route: 'dictionary' as AppRoute,
      bg: 'from-amber-600 to-orange-600',
    },
  ];

  useEffect(() => {
    const id = window.setInterval(() => {
      setSlide((prev) => (prev + 1) % banners.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, [banners.length]);

  const getStatus = (lesson: Lesson): 'completed' | 'current' | 'locked' => {
    if (user.lessonsCompleted.includes(lesson.id)) return 'completed';
    if (!lesson.requiredLessonId || user.lessonsCompleted.includes(lesson.requiredLessonId)) {
      return 'current';
    }
    return 'locked';
  };

  const completedCount = user.lessonsCompleted.length;
  const totalCount = LESSONS.length;
  const overallPct = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="animate-fade-in space-y-6">
      {/* Banner carousel */}
      <div className="overflow-hidden rounded-3xl shadow-sm">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${slide * 100}%)` }}
        >
          {banners.map((b, i) => (
            <div
              key={i}
              className={`min-w-full bg-gradient-to-br ${b.bg} p-5 text-white`}
            >
              <div className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white/80">
                <Sparkles className="h-3.5 w-3.5" />
                Kindi
              </div>
              <h3 className="text-xl font-extrabold">{b.title}</h3>
              <p className="mt-1 mb-4 max-w-[260px] text-sm text-white/90">{b.desc}</p>
              <button
                type="button"
                onClick={() => onNavigate(b.route)}
                className="rounded-xl bg-white/20 px-3.5 py-2 text-xs font-bold text-white backdrop-blur-sm transition hover:bg-white/30"
              >
                {b.cta}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Dots */}
      <div className="-mt-3 flex justify-center gap-1.5">
        {banners.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Banner ${i + 1}`}
            onClick={() => setSlide(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === slide ? 'w-6 bg-primary' : 'w-1.5 bg-border'
            }`}
          />
        ))}
      </div>

      {/* Overall progress */}
      <div className="rounded-2xl border border-border bg-surface p-4">
        <div className="mb-2 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-text">{tr('lessons_title')}</h2>
            <p className="text-xs text-muted">{tr('lessons_subtitle')}</p>
          </div>
          <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-bold text-primary">
            {completedCount}/{totalCount}
          </span>
        </div>
        <div className="h-2.5 overflow-hidden rounded-full bg-surface-alt">
          <div
            className="h-full rounded-full bg-primary transition-all duration-500"
            style={{ width: `${overallPct}%` }}
          />
        </div>
      </div>

      {/* Lesson roadmap cards */}
      <div className="relative space-y-3 pb-4">
        <div className="absolute top-6 bottom-10 left-[2.15rem] w-0.5 bg-border" aria-hidden="true" />

        {LESSONS.map((lesson) => {
          const status = getStatus(lesson);
          const cat = getCategoryById(lesson.category);
          const title = user.lang === 'inga' ? lesson.title_inga : lesson.title_es;
          const catName = user.lang === 'inga' ? cat.name_inga : cat.name_es;

          return (
            <button
              key={lesson.id}
              type="button"
              onClick={() => {
                void hapticLight();
                if (status === 'locked') {
                  showToast(tr('lesson_locked_toast'), 'info');
                } else {
                  setPreviewLesson(lesson);
                }
              }}
              className={`relative flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition ${
                status === 'current'
                  ? 'btn-tactile-surface border-primary bg-surface ring-2 ring-primary/20'
                  : status === 'completed'
                    ? 'border-border bg-surface hover:border-primary/40'
                    : 'border-border bg-surface-alt/70 opacity-70'
              }`}
            >
              <div
                className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl ${
                  status === 'completed'
                    ? 'bg-primary text-primary-fg'
                    : status === 'current'
                      ? 'bg-primary-soft text-primary ring-2 ring-primary/30'
                      : 'bg-surface-alt text-muted ring-1 ring-border'
                }`}
              >
                {status === 'completed' ? (
                  <Check className="h-6 w-6 stroke-[3]" />
                ) : status === 'locked' ? (
                  <Lock className="h-5 w-5" />
                ) : (
                  <span>{lesson.icon}</span>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="mb-0.5 flex items-center gap-2">
                  <span
                    className="text-[11px] font-bold uppercase tracking-wide"
                    style={{ color: status === 'locked' ? 'var(--kindi-muted)' : cat.color }}
                  >
                    {catName}
                  </span>
                  {status === 'current' && (
                    <span className="rounded-full bg-primary-soft px-2 py-0.5 text-[10px] font-bold text-primary">
                      {tr('lesson_current_badge')}
                    </span>
                  )}
                  {status === 'completed' && (
                    <span className="rounded-full bg-success-soft px-2 py-0.5 text-[10px] font-bold text-primary">
                      {tr('lesson_completed_badge')}
                    </span>
                  )}
                </div>
                <div className="truncate font-[family-name:var(--font-heading)] text-base font-bold text-text">
                  {title}
                </div>
                <div className="text-xs text-muted">
                  {lesson.wordIds.length} {tr('lesson_words_count')} · +50 XP
                </div>
              </div>

              {status !== 'locked' && (
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                    status === 'current' ? 'bg-primary text-primary-fg' : 'bg-surface-alt text-muted'
                  }`}
                >
                  <Play className="h-4 w-4 fill-current" />
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Lesson Preview Modal */}
      <Modal open={Boolean(previewLesson)} onClose={() => setPreviewLesson(null)}>
        {previewLesson && (() => {
          const cat = getCategoryById(previewLesson.category);
          const isCompleted = user.lessonsCompleted.includes(previewLesson.id);
          const title = user.lang === 'inga' ? previewLesson.title_inga : previewLesson.title_es;
          const catName = user.lang === 'inga' ? cat.name_inga : cat.name_es;
          const noHearts = user.hearts <= 0;

          return (
            <div className="text-center">
              <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-soft text-4xl">
                {previewLesson.icon}
              </div>
              <span
                className="inline-block rounded-full px-3 py-0.5 text-xs font-bold"
                style={{ color: cat.color, backgroundColor: `${cat.color}1A` }}
              >
                {catName}
              </span>
              <h3 className="mt-2 text-2xl font-extrabold text-text">{title}</h3>
              <p className="mt-1 mb-5 text-sm text-muted">
                {previewLesson.wordIds.length} {tr('lesson_words_count')} · 6 ejercicios
              </p>

              {noHearts && !isCompleted ? (
                <div className="space-y-3">
                  <div className="rounded-2xl bg-danger-soft p-3 text-xs font-medium text-danger">
                    <Heart className="mx-auto mb-1 h-4 w-4 fill-current" />
                    <div className="font-bold">{tr('lesson_no_hearts_title')}</div>
                    <p className="mt-0.5 opacity-90">{tr('lesson_no_hearts_desc')}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreviewLesson(null)}
                    className="w-full rounded-2xl border border-border bg-surface-alt py-3.5 text-sm font-bold text-text"
                  >
                    {tr('close')}
                  </button>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      const chosen = previewLesson;
                      setPreviewLesson(null);
                      onStartLesson(chosen, noHearts && isCompleted);
                    }}
                    className="btn-tactile w-full rounded-2xl bg-primary py-3.5 text-sm font-bold text-primary-fg hover:bg-primary-hover"
                  >
                    {noHearts && isCompleted
                      ? tr('lesson_recover_heart')
                      : isCompleted
                        ? tr('lesson_practice_again')
                        : tr('start')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewLesson(null)}
                    className="w-full rounded-2xl py-2.5 text-sm font-semibold text-muted hover:text-text"
                  >
                    {tr('cancel')}
                  </button>
                </div>
              )}
            </div>
          );
        })()}
      </Modal>
    </div>
  );
}
