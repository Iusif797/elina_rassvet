import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = '', showText = true }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
        aria-hidden
      >
        <circle cx="20" cy="20" r="18" stroke="url(#logoGrad)" strokeWidth="2" fill="none" />
        <path
          d="M12 20c0-4 2-8 8-8s8 4 8 8-2 8-8 8-8-4-8-8"
          stroke="url(#logoGrad)"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M14 20c0-2.5 1.5-5 6-5s6 2.5 6 5"
          stroke="url(#logoGrad)"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.8"
        />
        <defs>
          <linearGradient id="logoGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="#7c3aed" />
            <stop offset="1" stopColor="#4f46e5" />
          </linearGradient>
        </defs>
      </svg>
      {showText && (
        <span className="font-serif text-xl font-bold tracking-tight text-slate-800 whitespace-nowrap">
          Дыхание Жизни
        </span>
      )}
    </div>
  );
};
