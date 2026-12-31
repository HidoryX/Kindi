import { useMemo, useState } from 'react';
import { Check, Heart, X, Zap } from 'lucide-react';
import { Confetti } from '../../components/Confetti';
import { Modal } from '../../components/Modal';
import { XP_REWARDS } from '../../data/gamification';
import { useKindi } from '../../hooks/useKindi';
import { generateExercises } from '../../lib/exercises';
import { hapticError, hapticLight, hapticSuccess } from '../../lib/native';
import type { Lesson } from '../../types';

interface ExerciseViewProps {
  lesson: Lesson;
  recoverHeartMode: boolean;
  onExit: () => void;
}

type StepStatus = 'idle' | 'correct' | 'wrong';

export function ExerciseView({ lesson, recoverHeartMode, onExit }: ExerciseViewProps) {
  const { user, tr, recordAttempt, awardXp, loseHeart, completeLesson } = useKindi();
  const questions = useMemo(() => generateExercises(lesson, 6), [lesson]);

  const [index, setIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [status, setStatus] = useState<StepStatus>('idle');
  const [correctCount, setCorrectCount] = useState(0);
  const [sessionXp, setSessionXp] = useState(0);
  const [phase, setPhase] = useState<'playing' | 'results' | 'gameover'>('playing');
  const [confirmQuit, setConfirmQuit] = useState(false);
  const [recoveredHeart, setRecoveredHeart] = useState(false);

  const current = questions[index];
  const progressPct = questions.length > 0 ? Math.round((index / questions.length) * 100) : 0;

  const handleCheck = () => {
    if (!current || selectedId === null || status !== 'idle') return;
    const isCorrect = selectedId === current.targetWord.id;
    recordAttempt(isCorrect);

    if (isCorrect) {
      setStatus('correct');
      setCorrectCount((c) => c + 1);
      awardXp(XP_REWARDS.CORRECT_ANSWER);
      setSessionXp((x) => x + XP_REWARDS.CORRECT_ANSWER);
      void hapticSuccess();
    } else {
      setStatus('wrong');
      void hapticError();
      if (!recoverHeartMode) {
        const remaining = loseHeart();
        if (remaining <= 0) {
          window.setTimeout(() => setPhase('gameover'), 950);
        }
      }
    }
  };

  const handleNext = () => {
    void hapticLight();
    if (index + 1 >= questions.length) {
      const passed = correctCount >= Math.ceil(questions.length * 0.6);
      if (passed) {
        const res = completeLesson(lesson.id, lesson.wordIds, recoverHeartMode);
        setSessionXp((x) => x + res.xpEarned);
        setRecoveredHeart(res.recoveredHeart);
      }
      setPhase('results');
      return;
    }
    setIndex((i) => i + 1);
    setSelectedId(null);
    setStatus('idle');
  };

  if (phase === 'gameover') {
    return (
      <div
        className="flex min-h-dvh flex-col justify-between bg-bg px-6 py-8"
        style={{ paddingTop: 'calc(var(--safe-top) + 2rem)', paddingBottom: 'calc(var(--safe-bottom) + 2rem)' }}
      >
        <div />
        <div className="animate-pop-in text-center">
          <div className="mb-4 text-6xl">💔</div>
          <h2 className="text-2xl font-extrabold text-danger">{tr('exercise_gameover_title')}</h2>
          <p className="mx-auto mt-2 max-w-xs text-sm text-muted">{tr('exercise_gameover_desc')}</p>
        </div>
        <button
          type="button"
          onClick={onExit}
          className="btn-tactile-danger w-full rounded-2xl bg-danger py-4 text-base font-bold text-white"
        >
          {tr('back')}
        </button>
      </div>
    );
  }

  if (phase === 'results') {
    const passed = correctCount >= Math.ceil(questions.length * 0.6);
    return (
      <div
        className="flex min-h-dvh flex-col justify-between bg-bg px-6 py-8"
        style={{ paddingTop: 'calc(var(--safe-top) + 2rem)', paddingBottom: 'calc(var(--safe-bottom) + 2rem)' }}
      >
        {passed && <Confetti />}
        <div />
        <div className="animate-pop-in mx-auto w-full max-w-sm text-center">
          <div className="mb-4 text-6xl">{passed ? '🎉' : '💪'}</div>
          <h2 className={`text-3xl font-extrabold ${passed ? 'text-primary' : 'text-xp'}`}>
            {passed ? tr('exercise_completed') : tr('exercise_almost')}
          </h2>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-border bg-surface p-4">
              <div className="font-[family-name:var(--font-heading)] text-2xl font-extrabold text-primary">
                {correctCount}/{questions.length}
              </div>
              <div className="text-xs text-muted">{tr('exercise_accuracy')}</div>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-4">
              <div className="flex items-center justify-center gap-1 font-[family-name:var(--font-heading)] text-2xl font-extrabold text-xp">
                <Zap className="h-5 w-5 fill-current" />+{sessionXp}
              </div>
              <div className="text-xs text-muted">{tr('exercise_xp_earned')}</div>
            </div>
          </div>

          {recoveredHeart && (
            <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-danger-soft px-4 py-1.5 text-xs font-bold text-danger">
              <Heart className="h-3.5 w-3.5 fill-current" />
              {tr('exercise_heart_recovered')}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onExit}
          className="btn-tactile mx-auto w-full max-w-sm rounded-2xl bg-primary py-4 text-base font-bold text-primary-fg hover:bg-primary-hover"
        >
          {tr('continue')}
        </button>
      </div>
    );
  }

  if (!current) return null;

  const isToSpanish = current.type === 'translate_to_spanish';
  const promptWord = isToSpanish ? current.targetWord.inga : current.targetWord.spanish;
  const correctAnswerText = isToSpanish ? current.targetWord.spanish : current.targetWord.inga;

  return (
    <div
      className="flex min-h-dvh flex-col bg-bg"
      style={{ paddingTop: 'var(--safe-top)', paddingBottom: 'var(--safe-bottom)' }}
    >
      {/* Top exercise bar */}
      <div className="mx-auto flex w-full max-w-md items-center gap-3 px-4 py-4">
        <button
          type="button"
          onClick={() => setConfirmQuit(true)}
          className="flex h-9 w-9 items-center justify-center rounded-full text-muted transition hover:bg-surface-alt hover:text-text"
          aria-label={tr('quit')}
        >
          <X className="h-5 w-5" />
        </button>

        <div className="h-3 flex-1 overflow-hidden rounded-full bg-surface-alt ring-1 ring-border">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="flex items-center gap-1 rounded-full bg-danger-soft px-2.5 py-1 text-xs font-bold text-danger">
          <Heart className="h-3.5 w-3.5 fill-current" />
          <span>{user.hearts}</span>
        </div>
      </div>

      {/* Question */}
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-5 pb-6">
        <p className="mb-2 text-center text-xs font-bold uppercase tracking-wider text-muted">
          {isToSpanish ? tr('exercise_to_es') : tr('exercise_to_inga')}
        </p>

        <div className="mb-8 rounded-3xl border border-border bg-surface px-6 py-8 text-center shadow-sm">
          <div className="font-[family-name:var(--font-heading)] text-3xl font-extrabold text-primary">
            {promptWord}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {current.options.map((opt) => {
            const label = isToSpanish ? opt.spanish : opt.inga;
            const isSelected = selectedId === opt.id;
            const isRightOption = opt.id === current.targetWord.id;

            let style =
              'btn-tactile-surface border-border bg-surface text-text hover:border-primary/50';
            if (status === 'idle' && isSelected) {
              style = 'border-primary bg-primary-soft text-primary ring-2 ring-primary/30';
            } else if (status !== 'idle' && isRightOption) {
              style = 'border-primary bg-success-soft text-primary ring-2 ring-primary/30';
            } else if (status === 'wrong' && isSelected && !isRightOption) {
              style = 'border-danger bg-danger-soft text-danger ring-2 ring-danger/30';
            } else if (status !== 'idle') {
              style = 'border-border bg-surface-alt/60 text-muted opacity-70';
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={status !== 'idle'}
                onClick={() => {
                  void hapticLight();
                  setSelectedId(opt.id);
                }}
                className={`flex items-center justify-between rounded-2xl border-2 px-5 py-4 text-left text-base font-bold transition ${style}`}
              >
                <span>{label}</span>
                {status !== 'idle' && isRightOption && <Check className="h-5 w-5 text-primary" />}
                {status === 'wrong' && isSelected && !isRightOption && <X className="h-5 w-5 text-danger" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer feedback / CTA */}
      <div
        className={`border-t px-5 py-4 transition-colors ${
          status === 'correct'
            ? 'border-primary/30 bg-success-soft'
            : status === 'wrong'
              ? 'border-danger/30 bg-danger-soft'
              : 'border-border bg-surface'
        }`}
      >
        <div className="mx-auto max-w-md space-y-3">
          {status !== 'idle' && (
            <div className="flex items-center gap-2 text-sm font-bold">
              {status === 'correct' ? (
                <span className="text-primary">
                  {tr('exercise_correct')} (+{XP_REWARDS.CORRECT_ANSWER} XP)
                </span>
              ) : (
                <span className="text-danger">
                  {tr('exercise_incorrect')} <strong className="underline">{correctAnswerText}</strong>
                </span>
              )}
            </div>
          )}

          {status === 'idle' ? (
            <button
              type="button"
              disabled={selectedId === null}
              onClick={handleCheck}
              className="btn-tactile w-full rounded-2xl bg-primary py-3.5 text-base font-bold text-primary-fg disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none"
            >
              {tr('check')}
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className={`w-full rounded-2xl py-3.5 text-base font-bold text-white ${
                status === 'correct' ? 'btn-tactile bg-primary text-primary-fg' : 'btn-tactile-danger bg-danger'
              }`}
            >
              {tr('continue')}
            </button>
          )}
        </div>
      </div>

      {/* Quit confirmation modal */}
      <Modal open={confirmQuit} onClose={() => setConfirmQuit(false)}>
        <div className="text-center">
          <h3 className="text-xl font-extrabold text-text">{tr('exercise_quit_title')}</h3>
          <p className="mt-1.5 mb-5 text-sm text-muted">{tr('exercise_quit_desc')}</p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setConfirmQuit(false)}
              className="flex-1 rounded-2xl border border-border bg-surface-alt py-3 text-sm font-bold text-text"
            >
              {tr('cancel')}
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirmQuit(false);
                onExit();
              }}
              className="btn-tactile-danger flex-1 rounded-2xl bg-danger py-3 text-sm font-bold text-white"
            >
              {tr('quit')}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
