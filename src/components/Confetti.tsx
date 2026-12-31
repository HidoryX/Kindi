import { useMemo } from 'react';

const COLORS = ['#059669', '#0D9488', '#D97706', '#10B981', '#F59E0B', '#F43F5E'];

export function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => ({
        id: i,
        left: `${(i * 29) % 100}%`,
        color: COLORS[i % COLORS.length],
        delay: `${(i % 7) * 0.08}s`,
        duration: `${1.8 + (i % 5) * 0.35}s`,
        dx: `${((i % 9) - 4) * 18}px`,
        round: i % 2 === 0,
      })),
    [],
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {pieces.map((p) => (
        <span
          key={p.id}
          style={{
            position: 'absolute',
            top: '-16px',
            left: p.left,
            width: '10px',
            height: '10px',
            backgroundColor: p.color,
            borderRadius: p.round ? '9999px' : '2px',
            animation: `confettiFall ${p.duration} cubic-bezier(.37,0,.63,1) ${p.delay} forwards`,
            ['--dx' as string]: p.dx,
          }}
        />
      ))}
    </div>
  );
}
