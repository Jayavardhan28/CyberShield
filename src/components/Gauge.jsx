import React from 'react';

export default function Gauge({ value = 0, size = 160, strokeWidth = 12, label = 'Security Score' }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference;

  // Determine color matching risk
  const getStrokeColor = () => {
    if (value >= 80) return 'url(#gauge-success)';
    if (value >= 50) return 'url(#gauge-warning)';
    return 'url(#gauge-danger)';
  };

  const getTextColorClass = () => {
    if (value >= 80) return 'text-emerald-400 text-glow-success';
    if (value >= 50) return 'text-amber-400 text-glow-warning';
    return 'text-rose-400 text-glow-danger';
  };

  return (
    <div className="flex flex-col items-center justify-center relative select-none">
      <svg width={size} height={size} className="transform -rotate-90">
        <defs>
          <linearGradient id="gauge-success" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#34D399" />
          </linearGradient>
          <linearGradient id="gauge-warning" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#FBBF24" />
          </linearGradient>
          <linearGradient id="gauge-danger" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EF4444" />
            <stop offset="100%" stopColor="#F87171" />
          </linearGradient>
        </defs>
        
        {/* Track circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="#1E293B"
          strokeWidth={strokeWidth}
          className="opacity-70"
        />
        
        {/* Animated fill circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={getStrokeColor()}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1s ease-in-out' }}
        />
      </svg>
      
      {/* Central label and value */}
      <div className="absolute flex flex-col items-center justify-center">
        <span className={`text-3xl font-extrabold tracking-tight ${getTextColorClass()}`}>
          {value}%
        </span>
        <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mt-0.5">
          {label}
        </span>
      </div>
    </div>
  );
}
