
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  variant?: 'glass' | 'accent' | 'dark' | 'minimal';
}

export const Card: React.FC<CardProps> = ({ children, className = '', title, subtitle, variant = 'glass' }) => {
  const variantStyles = {
    glass: 'aura-glass',
    accent: 'mesh-aura text-white aura-depth-2',
    dark: 'bg-[#121212] text-white aura-depth-2',
    minimal: 'bg-transparent border border-gray-200/50'
  };

  return (
    <div className={`rounded-[2.8rem] p-10 transition-all duration-700 premium-hover relative overflow-hidden ${variantStyles[variant]} ${className}`}>
      {/* Decorative Inner Glow */}
      {variant === 'glass' && (
        <div className="absolute inset-0 pointer-events-none rounded-[2.8rem] border-[1.5px] border-white/60 shadow-[inset_0_0_20px_rgba(255,255,255,0.4)]" />
      )}

      {title && (
        <div className="relative z-10 flex justify-between items-baseline mb-8">
          <div>
            <h3 className={`text-3xl font-black tracking-tighter ${variant === 'accent' || variant === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {title}
            </h3>
            {subtitle && (
              <p className={`editorial-caps mt-2 ${variant === 'accent' || variant === 'dark' ? 'text-white/60' : 'text-gray-400'}`}>
                {subtitle}
              </p>
            )}
          </div>
          <div className={`w-8 h-[2px] ${variant === 'accent' || variant === 'dark' ? 'bg-white/20' : 'bg-gray-100'}`} />
        </div>
      )}

      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};
