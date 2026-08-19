import React, { useEffect, useState } from 'react';
import { AnimatedLogo } from './AnimatedLogo';

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(15);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 400);
          return 100;
        }
        return prev + Math.floor(Math.random() * 18) + 12;
      });
    }, 280);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden text-white select-none"
      style={{
        background: 'linear-gradient(135deg, #0D0A2E 0%, #1A1155 25%, #2B1B6E 50%, #3D2393 75%, #1A1155 100%)',
      }}
    >
      {/* === COSMIC BACKGROUND EFFECTS === */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Central white glow behind logo */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[55%] w-[500px] h-[500px] bg-white/[0.08] rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[55%] w-[300px] h-[300px] bg-white/[0.12] rounded-full blur-[60px]" />

        {/* Dashed orbit rings */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[320px] rounded-full border border-dashed border-purple-400/25"
          style={{ transform: 'translate(-50%, -50%) rotateX(65deg)', animationDuration: '40s' }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full border border-dashed border-purple-300/15 animate-spin"
          style={{ transform: 'translate(-50%, -50%) rotateX(65deg) rotateZ(15deg)', animationDuration: '80s' }}
        />

        {/* Bottom glowing platform ellipses */}
        <div className="absolute bottom-[12%] left-1/2 -translate-x-1/2 w-[600px] h-[80px] rounded-[100%] border border-white/[0.12]" />
        <div className="absolute bottom-[10%] left-1/2 -translate-x-1/2 w-[500px] h-[60px] rounded-[100%] border border-white/[0.08]" />
        <div className="absolute bottom-[8%] left-1/2 -translate-x-1/2 w-[400px] h-[40px] rounded-[100%] border border-white/[0.05]" />

        {/* === FLOATING SPACE OBJECTS === */}

        {/* Top-left: Graduation Cap */}
        <div className="absolute top-[10%] left-[10%] animate-bounce" style={{ animationDuration: '4.5s' }}>
          <svg width="60" height="50" viewBox="0 0 60 50">
            <polygon points="30,5 55,20 30,30 5,20" fill="#1E1B4B" stroke="#4338CA" strokeWidth="1.5" />
            <rect x="22" y="30" width="16" height="8" rx="2" fill="#312E81" stroke="#4338CA" strokeWidth="1" />
            <line x1="30" y1="5" x2="30" y2="2" stroke="#EAB308" strokeWidth="1.5" />
            <circle cx="30" cy="2" r="2" fill="#EAB308" />
          </svg>
        </div>

        {/* Top-right: Saturn/planet with ring (cyan) */}
        <div className="absolute top-[12%] right-[12%] animate-bounce" style={{ animationDuration: '5s' }}>
          <svg width="65" height="55" viewBox="0 0 65 55">
            <ellipse cx="32" cy="30" rx="28" ry="8" fill="none" stroke="#38BDF8" strokeWidth="2" opacity="0.7" transform="rotate(-20, 32, 30)" />
            <circle cx="32" cy="28" r="14" fill="url(#planetGrad1)" />
            <defs>
              <linearGradient id="planetGrad1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#06B6D4" />
                <stop offset="100%" stopColor="#3B82F6" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Left: Open book */}
        <div className="absolute top-[38%] left-[6%] animate-bounce" style={{ animationDuration: '5.5s' }}>
          <svg width="60" height="45" viewBox="0 0 60 45">
            <path d="M5 10 Q30 5 30 25 L30 40 Q30 20 5 25 Z" fill="#FDE68A" stroke="#CA8A04" strokeWidth="1.2" />
            <path d="M55 10 Q30 5 30 25 L30 40 Q30 20 55 25 Z" fill="#FEF3C7" stroke="#CA8A04" strokeWidth="1.2" />
            <line x1="12" y1="15" x2="26" y2="14" stroke="#D97706" strokeWidth="0.8" opacity="0.5" />
            <line x1="12" y1="19" x2="26" y2="18" stroke="#D97706" strokeWidth="0.8" opacity="0.5" />
            <line x1="12" y1="23" x2="24" y2="22" stroke="#D97706" strokeWidth="0.8" opacity="0.4" />
          </svg>
        </div>

        {/* Right: Pencil (multicolor) */}
        <div className="absolute top-[35%] right-[8%] animate-bounce" style={{ animationDuration: '4s' }}>
          <svg width="50" height="60" viewBox="0 0 50 60" transform="rotate(25)">
            <rect x="18" y="5" width="14" height="35" rx="2" fill="#60A5FA" />
            <rect x="18" y="5" width="14" height="8" rx="2" fill="#F87171" />
            <rect x="18" y="13" width="14" height="8" fill="#FBBF24" />
            <polygon points="18,40 32,40 25,52" fill="#FDE68A" />
            <rect x="20" y="3" width="10" height="4" rx="1" fill="#D4D4D8" />
          </svg>
        </div>

        {/* Bottom-left: Pink/magenta planet with ring */}
        <div className="absolute bottom-[20%] left-[15%] animate-bounce" style={{ animationDuration: '6s' }}>
          <svg width="50" height="50" viewBox="0 0 50 50">
            <ellipse cx="25" cy="25" rx="22" ry="6" fill="none" stroke="#F0ABFC" strokeWidth="1.5" opacity="0.6" />
            <circle cx="25" cy="24" r="12" fill="url(#planetGrad2)" />
            <defs>
              <linearGradient id="planetGrad2" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#E879F9" />
                <stop offset="100%" stopColor="#C084FC" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Bottom-right: Lightbulb */}
        <div className="absolute bottom-[22%] right-[14%] animate-pulse" style={{ animationDuration: '3s' }}>
          <svg width="35" height="50" viewBox="0 0 35 50">
            <circle cx="17" cy="17" r="12" fill="#FBBF24" opacity="0.3" />
            <circle cx="17" cy="17" r="8" fill="#FDE68A" />
            <rect x="13" y="28" width="8" height="6" rx="2" fill="#94A3B8" />
            <path d="M13 25 Q17 30, 21 25" stroke="#CA8A04" strokeWidth="1.5" fill="none" />
            {/* Glow rays */}
            <line x1="17" y1="2" x2="17" y2="5" stroke="#FDE68A" strokeWidth="1.5" opacity="0.6" />
            <line x1="5" y1="17" x2="8" y2="17" stroke="#FDE68A" strokeWidth="1.5" opacity="0.6" />
            <line x1="29" y1="17" x2="26" y2="17" stroke="#FDE68A" strokeWidth="1.5" opacity="0.6" />
          </svg>
        </div>

        {/* Sparkle Stars scattered across */}
        {[
          { top: '8%', left: '30%', size: 14, delay: '0s', color: '#FDE68A' },
          { top: '15%', left: '55%', size: 10, delay: '0.5s', color: '#C4B5FD' },
          { top: '25%', left: '80%', size: 12, delay: '1s', color: '#FDE68A' },
          { top: '50%', left: '90%', size: 8, delay: '1.5s', color: '#93C5FD' },
          { top: '60%', left: '5%', size: 10, delay: '2s', color: '#F0ABFC' },
          { top: '75%', left: '75%', size: 6, delay: '0.8s', color: '#C4B5FD' },
          { top: '20%', left: '18%', size: 8, delay: '1.2s', color: '#FDE68A' },
          { top: '45%', left: '45%', size: 6, delay: '0.3s', color: '#E0F2FE' },
          { top: '70%', left: '30%', size: 8, delay: '1.8s', color: '#C4B5FD' },
          { top: '85%', left: '60%', size: 10, delay: '0.6s', color: '#FDE68A' },
        ].map((star, i) => (
          <svg
            key={i}
            className="absolute animate-pulse"
            style={{ top: star.top, left: star.left, animationDelay: star.delay, animationDuration: '2.5s' }}
            width={star.size}
            height={star.size}
            viewBox="0 0 16 16"
          >
            <path
              d="M8 0 L9.5 6.5 L16 8 L9.5 9.5 L8 16 L6.5 9.5 L0 8 L6.5 6.5 Z"
              fill={star.color}
            />
          </svg>
        ))}
      </div>

      {/* === CENTER LOGO & TITLE === */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-md px-6 animate-pop-in">
        {/* Glowing Logo Container */}
        <div className="relative mb-5">
          {/* Soft white glow behind logo */}
          <div className="absolute -inset-6 bg-white/[0.06] rounded-full blur-2xl" />
          <div className="absolute -inset-3 bg-white/[0.04] rounded-full blur-xl" />

          <div className="w-32 h-32 sm:w-40 sm:h-40 flex items-center justify-center relative z-10">
            <AnimatedLogo size="lg" />
          </div>
        </div>

        {/* Title Text */}
        <h1
          className="text-4xl sm:text-5xl font-black tracking-tight mb-2"
          style={{
            background: 'linear-gradient(135deg, #FFFFFF 0%, #C4B5FD 50%, #93C5FD 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          TeachBack
        </h1>

        <p className="text-base sm:text-lg text-purple-200/90 font-medium tracking-wide mb-10">
          Don't just learn it. Teach it back.
        </p>

        {/* Progress Bar */}
        <div className="w-full max-w-xs space-y-2.5">
          <p className="text-sm text-purple-200/80 font-medium text-center">
            Preparing your learning journey...
          </p>

          <div className="relative w-full h-3 bg-white/[0.08] rounded-full overflow-hidden border border-white/[0.1]">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${Math.min(100, progress)}%`,
                background: 'linear-gradient(90deg, #7C3AED 0%, #6366F1 40%, #818CF8 100%)',
              }}
            />
          </div>

          <p className="text-xs text-purple-300/60 font-mono text-right">
            {Math.min(100, progress)}%
          </p>
        </div>
      </div>
    </div>
  );
};
