import React, { useMemo } from 'react';

interface ConfettiBurstProps {
  active: boolean;
  triggerKey: number;
}

const COLORS = ['#FACC15', '#F97316', '#38BDF8', '#34D399', '#FB7185', '#A78BFA'];

export const ConfettiBurst: React.FC<ConfettiBurstProps> = ({ active, triggerKey }) => {
  const pieces = useMemo(() => {
    return Array.from({ length: 28 }, (_, i) => {
      const left = 10 + ((i * 37) % 80);
      const tx = ((i % 2 === 0 ? 1 : -1) * (25 + ((i * 19) % 95)));
      const rot = (i % 2 === 0 ? 1 : -1) * (360 + ((i * 53) % 360));
      const delay = (i % 8) * 35;
      const color = COLORS[i % COLORS.length];
      const isCircle = i % 3 === 0;
      const size = 9 + (i % 6);
      return { i, left, tx, rot, delay, color, isCircle, size };
    });
  }, [triggerKey]);

  if (!active) return null;

  return (
    <div
      key={triggerKey}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-96 overflow-hidden"
      aria-hidden="true"
    >
      {pieces.map((p) => (
        <span
          key={p.i}
          className="animate-confetti absolute top-0 block"
          style={
            {
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.isCircle ? p.size : p.size * 0.65}px`,
              borderRadius: p.isCircle ? '9999px' : '3px',
              backgroundColor: p.color,
              animationDelay: `${p.delay}ms`,
              '--tx': `${p.tx}px`,
              '--rot': `${p.rot}deg`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
