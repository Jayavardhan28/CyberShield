import React from 'react';

export default function GlassCard({ children, className = '', hoverGlow = false, glowColor = 'primary', onClick }) {
  const getGlowStyle = () => {
    if (!hoverGlow) return '';
    switch (glowColor) {
      case 'success':
        return 'hover:shadow-glow-success hover:border-emerald-500/50';
      case 'danger':
        return 'hover:shadow-glow-danger hover:border-rose-500/50';
      case 'warning':
        return 'hover:shadow-glow-warning hover:border-amber-500/50';
      case 'primary':
      default:
        return 'hover:shadow-glow-primary hover:border-sky-500/50';
    }
  };

  return (
    <div 
      onClick={onClick}
      className={`glass-card p-6 rounded-2xl ${getGlowStyle()} ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
