
import React from 'react';

interface SegmentedGaugeProps {
  percentage: number;
  label: string;
}

export const SegmentedGauge: React.FC<SegmentedGaugeProps> = ({ percentage, label }) => {
  const segments = 40; // Increased density for "premium" look
  const activeSegments = Math.round((percentage / 100) * segments);

  return (
    <div className="relative flex flex-col items-center justify-center py-6 px-4">
      <svg viewBox="0 0 200 120" className="w-full max-w-[320px] drop-shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
        <defs>
          <linearGradient id="gaugeGradientPrimary" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#aca5d1" />
            <stop offset="100%" stopColor="#8a83b0" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {Array.from({ length: segments }).map((_, i) => {
          const angle = (i * (180 / segments)) + 180;
          const rad = (angle * Math.PI) / 180;
          const r1 = 78;
          const r2 = 92;
          const x1 = 100 + r1 * Math.cos(rad);
          const y1 = 100 + r1 * Math.sin(rad);
          const x2 = 100 + r2 * Math.cos(rad);
          const y2 = 100 + r2 * Math.sin(rad);

          const isActive = i < activeSegments;

          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={isActive ? "url(#gaugeGradientPrimary)" : "rgba(0,0,0,0.04)"}
              strokeWidth={isActive ? "3.5" : "2"}
              strokeLinecap="round"
              filter={isActive ? "url(#glow)" : ""}
              className="transition-all duration-700"
            />
          );
        })}
      </svg>
      <div className="absolute top-[55%] flex flex-col items-center">
        <div className="flex items-start gap-1">
          <span className="text-7xl font-black text-gray-900 tracking-tighter leading-none">{percentage}</span>
          <span className="text-xl font-light text-aura-500 mt-2">%</span>
        </div>
        <span className="editorial-caps text-gray-400 mt-4">{label}</span>
      </div>
    </div>
  );
};
