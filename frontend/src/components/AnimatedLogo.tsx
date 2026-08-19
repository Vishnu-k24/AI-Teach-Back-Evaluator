import React from 'react';

interface AnimatedLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const AnimatedLogo: React.FC<AnimatedLogoProps> = ({ size = 'md', className = '' }) => {
  const sizeMap = {
    sm: 'w-10 h-10',
    md: 'w-24 h-24',
    lg: 'w-32 h-32',
  };

  return (
    <div className={`relative flex items-center justify-center ${sizeMap[size]} ${className}`}>
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-md"
      >
        <defs>
          <linearGradient id="brainGrad" x1="40" y1="60" x2="160" y2="170" gradientUnits="userSpaceOnUse">
            <stop stopColor="#A78BFA" />
            <stop offset="0.5" stopColor="#8B7CF6" />
            <stop offset="1" stopColor="#6D28D9" />
          </linearGradient>
          <linearGradient id="capGrad" x1="60" y1="20" x2="140" y2="60" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1E1B4B" />
            <stop offset="1" stopColor="#312E81" />
          </linearGradient>
          <linearGradient id="pencilGrad" x1="160" y1="70" x2="185" y2="135" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FBBF24" />
            <stop offset="1" stopColor="#F59E0B" />
          </linearGradient>
          <linearGradient id="tasselGrad" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#F5C76A" />
            <stop offset="1" stopColor="#D97706" />
          </linearGradient>
        </defs>

        {/* Outer Glow Halo */}
        <circle cx="100" cy="115" r="55" fill="#DDD6FE" opacity="0.35" className="animate-pulse" />

        {/* 1. THE BRAIN (Center) */}
        <g className="brain-group">
          {/* Left Brain Hemisphere */}
          <path
            d="M96 85 C80 82, 60 90, 56 108 C52 122, 60 134, 68 138 C60 146, 64 160, 78 160 C88 160, 94 152, 96 145 Z"
            fill="url(#brainGrad)"
          />
          {/* Right Brain Hemisphere */}
          <path
            d="M104 85 C120 82, 140 90, 144 108 C148 122, 140 134, 132 138 C140 146, 136 160, 122 160 C112 160, 106 152, 104 145 Z"
            fill="url(#brainGrad)"
          />

          {/* Brain Inner Synaptic Grooves (White/Lavender lines) */}
          <path
            d="M74 105 C82 108, 86 118, 78 126 C72 132, 78 142, 88 142"
            stroke="#EDE9FE"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.85"
          />
          <path
            d="M126 105 C118 108, 114 118, 122 126 C128 132, 122 142, 112 142"
            stroke="#EDE9FE"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.85"
          />
          {/* Central Stem Line */}
          <path
            d="M100 88 V148"
            stroke="#6D28D9"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.6"
          />
          {/* Synapse light dots */}
          <circle cx="82" cy="118" r="2.5" fill="#F5C76A" />
          <circle cx="118" cy="118" r="2.5" fill="#F5C76A" />
          <circle cx="100" cy="132" r="2" fill="#67E8F9" />
        </g>

        {/* 2. GRADUATION CAP (Mortarboard on top with gentle floating) */}
        <g className="cap-floating" style={{ transformOrigin: '100px 50px' }}>
          {/* Skull Cap Base */}
          <path d="M78 52 C78 64, 122 64, 122 52 Z" fill="#1E1B4B" />
          {/* Diamond Mortarboard Top */}
          <polygon points="100,24 148,46 100,64 52,46" fill="url(#capGrad)" stroke="#312E81" strokeWidth="1.5" />
          {/* Button on top */}
          <ellipse cx="100" cy="44" rx="4" ry="2.5" fill="#F5C76A" />
          {/* Hanging Tassel */}
          <path
            d="M100 44 Q132 46, 138 68"
            stroke="url(#tasselGrad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Tassel End Bob */}
          <polygon points="135,68 141,68 140,78 136,78" fill="#F5C76A" />
        </g>

        {/* 3. ANIMATED PENCIL (At the side of the brain, hovering & sketching) */}
        <g className="pencil-writing" style={{ transformOrigin: '170px 105px' }}>
          {/* Pencil Body */}
          <polygon points="160,78 174,70 186,92 172,100" fill="url(#pencilGrad)" />
          {/* Pencil Wooden Tip */}
          <polygon points="160,78 172,100 152,98" fill="#FDE68A" />
          {/* Graphite Lead Point */}
          <polygon points="155,94 152,98 150,93" fill="#1E1B4B" />
          {/* Pencil Eraser on Top */}
          <polygon points="174,70 186,92 192,88 180,66" fill="#F43F5E" />
          {/* Metal Ferrule Band */}
          <polygon points="172,71 184,93 182,95 170,73" fill="#94A3B8" />

          {/* Sketch spark marks beside the pencil tip */}
          <path
            d="M146 104 Q148 112, 144 118"
            stroke="#8B7CF6"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="2 3"
          />
        </g>

        {/* Sparkles / Magic Stars */}
        <path
          d="M42 68 L44 74 L50 76 L44 78 L42 84 L40 78 L34 76 L40 74 Z"
          fill="#F5C76A"
          className="animate-ping"
          style={{ transformOrigin: '42px 76px', animationDuration: '3s' }}
        />
        <path
          d="M165 42 L166 46 L170 47 L166 48 L165 52 L164 48 L160 47 L164 46 Z"
          fill="#67E8F9"
          className="animate-pulse"
        />
      </svg>

      <style>{`
        .cap-floating {
          animation: capFloat 3.5s ease-in-out infinite alternate;
        }
        .pencil-writing {
          animation: pencilSketch 2.8s ease-in-out infinite alternate;
        }
        .brain-group {
          animation: brainPulse 4s ease-in-out infinite alternate;
        }

        @keyframes capFloat {
          0% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-3px) rotate(1.5deg); }
          100% { transform: translateY(1px) rotate(-1deg); }
        }

        @keyframes pencilSketch {
          0% { transform: translate(0px, 0px) rotate(0deg); }
          35% { transform: translate(-3px, 4px) rotate(-6deg); }
          70% { transform: translate(2px, -2px) rotate(4deg); }
          100% { transform: translate(-1px, 2px) rotate(-2deg); }
        }

        @keyframes brainPulse {
          0% { transform: scale(1); }
          100% { transform: scale(1.02); }
        }
      `}</style>
    </div>
  );
};
