import * as React from 'react';
import { useEffect, useRef, useState } from 'react';

interface WaveBorderProps {
  position?: 'top' | 'bottom';
  className?: string;
}

const WAVE_UNIT_WIDTH = 137.875;
const WAVE_HEIGHT = 73;
const STROKE_COLOR = '#FFFDE9';
const STROKE_WIDTH = 12.2556;

export default function WaveBorder({
  position = 'top',
  className = '',
}: WaveBorderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [waveCount, setWaveCount] = useState(10);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateCount = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setWaveCount(Math.max(3, Math.round(width / WAVE_UNIT_WIDTH)));
      }
    };

    updateCount();

    const observer = new ResizeObserver(updateCount);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const totalWidth = waveCount * WAVE_UNIT_WIDTH;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none w-full overflow-hidden leading-none ${
        position === 'bottom' ? 'scale-y-[-1]' : ''
      } ${className}`}
    >
      <svg
        width="100%"
        height={WAVE_HEIGHT}
        viewBox={`0 0 ${totalWidth} ${WAVE_HEIGHT}`}
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block w-full h-12 sm:h-16 lg:h-[73px]"
      >
        {Array.from({ length: waveCount }, (_, i) => {
          const x0 = i * WAVE_UNIT_WIDTH;
          const x1 = x0 + 45.9583;
          const x2 = x0 + 91.9167;
          const x3 = x0 + WAVE_UNIT_WIDTH;

          return (
            <g key={i}>
              <path
                d={`M${x0} 0C${x1} 56.6747 ${x2} 56.6747 ${x3} 0`}
                strokeWidth={STROKE_WIDTH}
                strokeLinecap="round"
                stroke={STROKE_COLOR}
              />
              <path
                d={`M${x0} 0C${x1} 87.8457 ${x2} 87.8457 ${x3} 0`}
                strokeWidth={STROKE_WIDTH}
                strokeLinecap="round"
                stroke={STROKE_COLOR}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
