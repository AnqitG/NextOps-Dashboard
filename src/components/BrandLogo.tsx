import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_STYLES = {
  sm: {
    iconBox: 'w-9 h-9 rounded-xl',
    initials: 'text-sm',
    name: 'text-[17px] leading-none',
    sub: 'text-[9px] tracking-[0.22em] mt-1',
    gap: 'gap-2.5',
  },
  md: {
    iconBox: 'w-12 h-12 rounded-2xl',
    initials: 'text-lg',
    name: 'text-2xl leading-none',
    sub: 'text-[10.5px] tracking-[0.24em] mt-1.5',
    gap: 'gap-3.5',
  },
  lg: {
    iconBox: 'w-14 h-14 rounded-2xl',
    initials: 'text-xl',
    name: 'text-3xl leading-none',
    sub: 'text-[11px] tracking-[0.26em] mt-1.5',
    gap: 'gap-4',
  },
} as const;

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'sm', className = '' }) => {
  const s = SIZE_STYLES[size];

  return (
    <div className={`inline-flex items-center ${s.gap} select-none ${className}`}>
      <div
        className={`${s.iconBox} relative flex items-center justify-center bg-gradient-to-br from-sky-500 via-cyan-500 to-indigo-600 shadow-lg shadow-sky-500/25 ring-1 ring-white/20 shrink-0`}
      >
        <span className={`${s.initials} font-display font-extrabold tracking-tight text-white`}>
          AG
        </span>
        <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-slate-900" />
      </div>

      <div className="flex flex-col text-left">
        <span
          className={`${s.name} font-display font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-sky-300 bg-clip-text text-transparent`}
        >
          Anqit Gupta
        </span>
        <span className={`${s.sub} font-mono font-bold uppercase text-sky-400/90`}>
          NextOps Industrial
        </span>
      </div>
    </div>
  );
};

export default BrandLogo;
