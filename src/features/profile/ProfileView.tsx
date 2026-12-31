import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Flame,
  GraduationCap,
  Heart,
  Languages,
  Monitor,
  Moon,
  Pencil,
  Sun,
  Target,
} from 'lucide-react';
import { Modal } from '../../components/Modal';
import { ACHIEVEMENTS, getLevelForXp, getXpProgress } from '../../data/gamification';
import { useKindi } from '../../hooks/useKindi';
import { useTheme } from '../../hooks/useTheme';
import { hapticLight } from '../../lib/native';
import { getNextHeartMs } from '../../lib/repository';
import type { Achievement, ThemePreference } from '../../types';

function formatCountdown(ms: number): string {
  const totalSec = Math.ceil(ms / 1000);
  const min = Math.floor(totalSec / 60);
  const sec = totalSec % 60;
  return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

export function ProfileView() {
  const { user, accuracy, tr, setLang, updateName, resetAllProgress, showToast } = useKindi();
  const { preference, setPreference } = useTheme();

  const [editNameOpen, setEditNameOpen] = useState(false);
  const [draftName, setDraftName] = useState(user.name);
  const [selectedAch, setSelectedAch] = useState<Achievement | null>(null);
  const [resetOpen, setResetOpen] = useState(false);
  const [nextHeartMs, setNextHeartMs] = useState<number | null>(() => getNextHeartMs(user));

  useEffect(() => {
    setNextHeartMs(getNextHeartMs(user));
    if (user.hearts >= user.maxHearts) return;
    const id = window.setInterval(() => {
      setNextHeartMs(getNextHeartMs(user));
    }, 1000);
    return () => window.clearInterval(id);
  }, [user]);

  const currentLevel = getLevelForXp(user.xp);
  const xpProgress = getXpProgress(user.xp);
  const isInga = user.lang === 'inga';
  const levelName = isInga ? currentLevel.name_inga : currentLevel.name_es;

  const handleSaveName = () => {
    if (!draftName.trim()) return;
    updateName(draftName);
    setEditNameOpen(false);
    showToast(tr('profile_name_updated'), 'success');
  };

  return (
    <div className="animate-fade-in space-y-5 pb-4">
      {/* Header Card */}
      <div className="rounded-3xl border border-border bg-surface p-6 text-center">
        <div className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-3xl bg-primary-soft text-4xl ring-2 ring-primary/20">
          {currentLevel.icon}
        </div>
        <button
          type="button"
          onClick={() => {
            setDraftName(user.name);
            setEditNameOpen(true);
          }}
          className="inline-flex items-center gap-2 font-[family-name:var(--font-heading)] text-2xl font-extrabold text-text hover:text-primary"
        >
          <span>{user.name}</span>
          <Pencil className="h-4 w-4 text-muted" />
        </button>
        <div className="mt-1 text-sm font-semibold text-primary">
          {tr('profile_level')} {currentLevel.level} · {levelName}
        </div>

        <div className="mt-4">
          <div className="h-2.5 overflow-hidden rounded-full bg-surface-alt">
            <div
              className="h-full rounded-full bg-primary transition-all duration-500"
              style={{ width: `${xpProgress.progress}%` }}
            />
          </div>
          <div className="mt-1.5 flex justify-between text-xs font-semibold text-muted">
            <span>{xpProgress.current} XP</span>
            <span>{xpProgress.isMax ? 'MAX' : `${xpProgress.needed} XP`}</span>
          </div>
        </div>
      </div>

      {/* Hearts status */}
      <div className="flex items-center justify-between rounded-2xl border border-border bg-surface px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-danger-soft text-danger">
            <Heart className="h-4 w-4 fill-current" />
          </div>
          <div>
            <div className="text-xs font-bold text-text">{tr('profile_hearts_status')}</div>
            <div className="text-[11px] text-muted">
              {user.hearts >= user.maxHearts || nextHeartMs === null
                ? tr('profile_hearts_full')
                : `${tr('profile_next_heart')} ${formatCountdown(nextHeartMs)}`}
            </div>
          </div>
        </div>
        <span className="text-sm font-extrabold text-danger">
          {user.hearts}/{user.maxHearts}
        </span>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-border bg-surface p-4">
          <Flame className="mb-1 h-5 w-5 text-streak" />
          <div className="font-[family-name:var(--font-heading)] text-2xl font-extrabold text-text">
            {user.streak}
          </div>
          <div className="text-xs text-muted">{tr('profile_streak')}</div>
        </div>
        <div className="rounded-2xl border border-border bg-surface p-4">
          <BookOpen className="mb-1 h-5 w-5 text-primary" />
          <div className="font-[family-name:var(--font-heading)] text-2xl font-extrabold text-text">
            {user.wordsLearned.length}
          </div>
          <div className="text-xs text-muted">{tr('profile_words')}</div>
        </div>
        <div className="rounded-2xl border border-border bg-surface p-4">
          <GraduationCap className="mb-1 h-5 w-5 text-teal" />
          <div className="font-[family-name:var(--font-heading)] text-2xl font-extrabold text-text">
            {user.lessonsCompleted.length}
          </div>
          <div className="text-xs text-muted">{tr('profile_lessons')}</div>
        </div>
        <div className="rounded-2xl border border-border bg-surface p-4">
          <Target className="mb-1 h-5 w-5 text-xp" />
          <div className="font-[family-name:var(--font-heading)] text-2xl font-extrabold text-text">
            {accuracy}%
          </div>
          <div className="text-xs text-muted">{tr('profile_accuracy')}</div>
        </div>
      </div>

      {/* Achievements */}
      <div>
        <h3 className="mb-2.5 text-lg font-extrabold text-text">
          {tr('profile_achievements')} ({user.achievements.length}/{ACHIEVEMENTS.length})
        </h3>
        <div className="grid grid-cols-4 gap-2.5 rounded-2xl border border-border bg-surface p-4">
          {ACHIEVEMENTS.map((ach) => {
            const unlocked = user.achievements.includes(ach.id);
            return (
              <button
                key={ach.id}
                type="button"
                onClick={() => setSelectedAch(ach)}
                className={`flex flex-col items-center justify-center rounded-2xl border p-3 transition ${
                  unlocked
                    ? 'border-xp/30 bg-xp-soft'
                    : 'border-border bg-surface-alt opacity-45 grayscale'
                }`}
              >
                <span className="text-2xl">{ach.icon}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Settings */}
      <div className="space-y-4 rounded-3xl border border-border bg-surface p-5">
        <h3 className="text-lg font-extrabold text-text">{tr('profile_settings')}</h3>

        {/* Theme selector */}
        <div className="space-y-2.5 border-b border-border pb-4">
          <div>
            <div className="text-sm font-bold text-text">{tr('profile_theme')}</div>
            <div className="text-xs text-muted">{tr('profile_theme_desc')}</div>
          </div>
          <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-surface-alt p-1">
            {([
              { id: 'light', label: tr('theme_light'), icon: Sun },
              { id: 'dark', label: tr('theme_dark'), icon: Moon },
              { id: 'system', label: tr('theme_system'), icon: Monitor },
            ] as Array<{ id: ThemePreference; label: string; icon: typeof Sun }>).map(
              ({ id, label, icon: Icon }) => {
                const active = preference === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      void hapticLight();
                      setPreference(id);
                    }}
                    className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition ${
                      active ? 'bg-surface text-primary shadow-sm' : 'text-muted hover:text-text'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{label}</span>
                  </button>
                );
              },
            )}
          </div>
        </div>

        {/* Language selector */}
        <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-soft text-primary">
              <Languages className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-bold text-text">{tr('profile_language')}</div>
              <div className="text-xs text-muted">{tr('profile_language_desc')}</div>
            </div>
          </div>
          <div className="flex rounded-xl bg-surface-alt p-1">
            <button
              type="button"
              onClick={() => setLang('es')}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                !isInga ? 'bg-surface text-primary shadow-sm' : 'text-muted'
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => setLang('inga')}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                isInga ? 'bg-surface text-primary shadow-sm' : 'text-muted'
              }`}
            >
              INGA
            </button>
          </div>
        </div>

        {/* Reset */}
        <button
          type="button"
          onClick={() => setResetOpen(true)}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-danger/30 bg-danger-soft py-3 text-sm font-bold text-danger transition hover:opacity-90"
        >
          <AlertTriangle className="h-4 w-4" />
          {tr('profile_reset')}
        </button>
      </div>

      {/* Edit Name Modal */}
      <Modal open={editNameOpen} onClose={() => setEditNameOpen(false)}>
        <h3 className="mb-3 text-center text-lg font-extrabold text-text">
          {tr('profile_edit_name')}
        </h3>
        <input
          type="text"
          maxLength={20}
          value={draftName}
          onChange={(e) => setDraftName(e.target.value)}
          placeholder={tr('profile_your_name')}
          className="w-full rounded-xl border border-border bg-bg px-3.5 py-3 text-sm text-text outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
        <div className="mt-4 flex gap-2.5">
          <button
            type="button"
            onClick={() => setEditNameOpen(false)}
            className="flex-1 rounded-2xl border border-border bg-surface-alt py-3 text-sm font-bold text-text"
          >
            {tr('cancel')}
          </button>
          <button
            type="button"
            onClick={handleSaveName}
            className="btn-tactile flex-1 rounded-2xl bg-primary py-3 text-sm font-bold text-primary-fg"
          >
            {tr('save')}
          </button>
        </div>
      </Modal>

      {/* Achievement Modal */}
      <Modal open={Boolean(selectedAch)} onClose={() => setSelectedAch(null)}>
        {selectedAch && (() => {
          const unlocked = user.achievements.includes(selectedAch.id);
          return (
            <div className="text-center">
              <div className={`mb-2 text-5xl ${unlocked ? '' : 'opacity-40 grayscale'}`}>
                {selectedAch.icon}
              </div>
              <h3 className="text-xl font-extrabold text-text">
                {isInga ? selectedAch.title_inga : selectedAch.title_es}
              </h3>
              <p className="mt-1 mb-3 text-sm text-muted">
                {isInga ? selectedAch.description_inga : selectedAch.description_es}
              </p>
              <span
                className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${
                  unlocked ? 'bg-success-soft text-primary' : 'bg-surface-alt text-muted'
                }`}
              >
                {unlocked ? `✅ ${tr('profile_unlocked')}` : `🔒 ${tr('profile_locked')}`}
              </span>
              <button
                type="button"
                onClick={() => setSelectedAch(null)}
                className="mt-5 w-full rounded-2xl border border-border bg-surface-alt py-3 text-sm font-bold text-text"
              >
                {tr('close')}
              </button>
            </div>
          );
        })()}
      </Modal>

      {/* Reset Confirm Modal */}
      <Modal open={resetOpen} onClose={() => setResetOpen(false)}>
        <div className="text-center">
          <div className="mb-2 text-4xl">⚠️</div>
          <h3 className="text-lg font-extrabold text-danger">{tr('profile_reset_title')}</h3>
          <p className="mt-1.5 mb-5 text-sm text-muted">{tr('profile_reset_desc')}</p>
          <div className="flex gap-2.5">
            <button
              type="button"
              onClick={() => setResetOpen(false)}
              className="flex-1 rounded-2xl border border-border bg-surface-alt py-3 text-sm font-bold text-text"
            >
              {tr('cancel')}
            </button>
            <button
              type="button"
              onClick={() => {
                resetAllProgress();
                setResetOpen(false);
                showToast(tr('profile_reset_done'), 'info');
              }}
              className="btn-tactile-danger flex-1 rounded-2xl bg-danger py-3 text-sm font-bold text-white"
            >
              {tr('reset')}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
