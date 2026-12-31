import { VOCABULARY } from '../data/vocabulary';
import type { ExerciseQuestion, Lesson, VocabWord } from '../types';

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Genera 6 ejercicios alternando Inga -> Español y Español -> Inga,
 * evitando que la misma palabra salga dos veces seguidas.
 */
export function generateExercises(lesson: Lesson, total = 6): ExerciseQuestion[] {
  const lessonWords: VocabWord[] = lesson.wordIds
    .map((id) => VOCABULARY.find((w) => w.id === id))
    .filter((w): w is VocabWord => Boolean(w));

  if (lessonWords.length === 0) return [];

  const questions: ExerciseQuestion[] = [];
  let bag = shuffle(lessonWords);
  let lastWordId: number | null = null;

  for (let i = 0; i < total; i += 1) {
    if (bag.length === 0) {
      bag = shuffle(lessonWords);
      if (bag.length > 1 && bag[0].id === lastWordId) {
        [bag[0], bag[1]] = [bag[1], bag[0]];
      }
    }

    const targetWord = bag.shift()!;
    lastWordId = targetWord.id;

    const type = i % 2 === 0 ? 'translate_to_spanish' : 'translate_to_inga';
    const wrongPool = shuffle(VOCABULARY.filter((w) => w.id !== targetWord.id)).slice(0, 3);
    const options = shuffle([targetWord, ...wrongPool]);

    questions.push({
      id: `${lesson.id}-${i}-${targetWord.id}`,
      type,
      targetWord,
      options,
    });
  }

  return questions;
}
