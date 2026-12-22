import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_STYLES = {
  sm: {
    wrapper: 'items-end',
    card: 'px-2.5 py-1 rounded-lg',
    img: 'h-7 sm:h-8 w-auto',
    credit: 'text-[9.5px] mt-1 pr-0.5',
  },
  md: {
    wrapper: 'items-start',
    card: 'px-3.5 py-2 rounded-xl',
    img: 'h-10 sm:h-11 w-auto',
    credit: 'text-[11px] mt-1.5 pl-1',
  },
  lg: {
    wrapper: 'items-center',
    card: 'px-5 py-2.5 rounded-2xl',
    img: 'h-12 sm:h-14 w-auto',
    credit: 'text-xs mt-2',
  },
} as const;

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'sm', className = '' }) => {
  const s = SIZE_STYLES[size];

  return (
    <div className={`inline-flex flex-col ${s.wrapper} select-none ${className}`}>
      <div className={`${s.card} bg-white/95 shadow-md shadow-black/25 ring-1 ring-white/20`}>
        <img
          src="/nextops-logo.png"
          alt="NextOps Industrial"
          className={`${s.img} object-contain block`}
        />
      </div>
      <a
        href="https://github.com/AnqitG"
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        title="Visit Anqit Gupta on GitHub"
        className={`${s.credit} font-mono tracking-wide text-slate-400 leading-none hover:text-slate-200 transition-colors cursor-pointer group/credit`}
      >
        by{' '}
        <span className="font-bold text-sky-400 group-hover/credit:text-sky-300 group-hover/credit:underline underline-offset-2 transition-colors">
          Anqit Gupta
        </span>
      </a>
    </div>
  );
};

export default BrandLogo;
