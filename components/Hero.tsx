import React from 'react';
import { ViewState } from '../types';

interface HeroProps {
  onNavigate: (view: ViewState) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <div className="relative h-[700px] w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[2000ms] hover:scale-105"
        style={{ backgroundImage: 'url("/images/hero-bg.png")' }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>
      </div>

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center text-white">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 backdrop-blur-sm">
          <span className="h-2 w-2 rounded-full bg-violet-400 animate-pulse"></span>
          <span className="text-sm font-medium tracking-wide text-white/90">Клуб медитаций</span>
        </div>
        <h1 className="mb-6 font-serif text-5xl font-bold leading-tight tracking-wide md:text-7xl">
          Дыхание Жизни
        </h1>
        <p className="mb-10 max-w-2xl text-lg font-light leading-relaxed text-white/90 md:text-xl">
          МЕДИТАЦИЯ — самый быстрый и лёгкий путь самотрансформации.
          Медитация погружает вас в состояние отождествления со своей Душой
          и помогает стать на шаг ближе к себе истинному.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <button
            onClick={() => onNavigate(ViewState.CATALOG)}
            className="rounded-full bg-violet-600 px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition-all hover:bg-violet-500 hover:shadow-lg hover:shadow-violet-500/25"
          >
            Наши программы
          </button>
          <button
            onClick={() => onNavigate(ViewState.ABOUT)}
            className="rounded-full border-2 border-white/30 px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition-all hover:bg-white/10 hover:border-white/50"
          >
            О клубе
          </button>
        </div>
      </div>
    </div>
  );
};
