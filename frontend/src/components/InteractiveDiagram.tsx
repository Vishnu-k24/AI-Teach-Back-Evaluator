import React from 'react';

interface InteractiveDiagramProps {
  topic: string;
}

export const InteractiveDiagram: React.FC<InteractiveDiagramProps> = ({ topic }) => {
  const lower = topic.toLowerCase();

  // Binary Search Tree — matches mockup: Root 50 purple, 30 green, 70 cyan, leaves orange/teal/blue/yellow
  if (lower.includes('binary search') || lower.includes('bst') || lower.includes('tree')) {
    return (
      <div className="flex flex-col items-center justify-center">
        <svg viewBox="0 0 300 220" className="w-full max-w-[260px] h-auto">
          {/* Branch Lines */}
          <line x1="150" y1="42" x2="85" y2="95" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
          <line x1="150" y1="42" x2="215" y2="95" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
          <line x1="85" y1="95" x2="45" y2="160" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="85" y1="95" x2="125" y2="160" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="215" y1="95" x2="175" y2="160" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="215" y1="95" x2="255" y2="160" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />

          {/* Root: 50 (purple) */}
          <circle cx="150" cy="38" r="22" fill="#7C3AED" />
          <text x="150" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">50</text>

          {/* Level 2: 30 (green), 70 (cyan) */}
          <circle cx="85" cy="95" r="19" fill="#10B981" />
          <text x="85" y="101" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">30</text>

          <circle cx="215" cy="95" r="19" fill="#06B6D4" />
          <text x="215" y="101" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">70</text>

          {/* Level 3: 20 (amber), 40 (teal), 60 (blue), 80 (yellow) */}
          <circle cx="45" cy="160" r="16" fill="#F59E0B" />
          <text x="45" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">20</text>

          <circle cx="125" cy="160" r="16" fill="#14B8A6" />
          <text x="125" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">40</text>

          <circle cx="175" cy="160" r="16" fill="#3B82F6" />
          <text x="175" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">60</text>

          <circle cx="255" cy="160" r="16" fill="#EAB308" />
          <text x="255" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">80</text>
        </svg>
      </div>
    );
  }

  // HTTP APIs Diagram
  if (lower.includes('api') || lower.includes('http') || lower.includes('rest')) {
    return (
      <div className="flex flex-col items-center justify-center">
        <svg viewBox="0 0 260 140" className="w-full max-w-[240px] h-auto">
          <rect x="15" y="45" width="65" height="50" rx="12" fill="#3B82F6" />
          <text x="47" y="70" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">Client</text>
          <text x="47" y="83" textAnchor="middle" fill="#DBEAFE" fontSize="9">App/Web</text>

          <rect x="180" y="45" width="65" height="50" rx="12" fill="#8B5CF6" />
          <text x="212" y="70" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">Server</text>
          <text x="212" y="83" textAnchor="middle" fill="#EDE9FE" fontSize="9">Backend</text>

          <path d="M85 58 H170" stroke="#60A5FA" strokeWidth="2.5" strokeDasharray="3 3" />
          <text x="127" y="52" textAnchor="middle" fill="#2563EB" fontSize="8" fontWeight="bold">GET /data</text>

          <path d="M170 82 H85" stroke="#34D399" strokeWidth="2.5" strokeDasharray="3 3" />
          <text x="127" y="100" textAnchor="middle" fill="#059669" fontSize="8" fontWeight="bold">200 OK JSON</text>
        </svg>
      </div>
    );
  }

  // Photosynthesis
  if (lower.includes('photo') || lower.includes('plant') || lower.includes('bio')) {
    return (
      <div className="flex flex-col items-center justify-center">
        <svg viewBox="0 0 260 140" className="w-full max-w-[240px] h-auto">
          <circle cx="45" cy="40" r="16" fill="#FACC15" />
          <text x="45" y="44" textAnchor="middle" fill="#78350F" fontSize="9" fontWeight="bold">Sun</text>

          <ellipse cx="130" cy="70" rx="40" ry="25" fill="#10B981" />
          <text x="130" y="74" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="900">Leaf Cell</text>

          <path d="M60 48 Q95 55, 100 65" stroke="#F59E0B" strokeWidth="2" fill="none" />
          <text x="65" y="90" fill="#0284C7" fontSize="8" fontWeight="bold">+ H2O</text>
          <text x="65" y="102" fill="#475569" fontSize="8" fontWeight="bold">+ CO2</text>

          <text x="180" y="65" fill="#16A34A" fontSize="9" fontWeight="bold">→ Glucose</text>
          <text x="180" y="82" fill="#059669" fontSize="9" fontWeight="bold">→ Oxygen</text>
        </svg>
      </div>
    );
  }

  // Generic fallback
  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="w-28 h-28 rounded-2xl bg-lavender-50 flex flex-col items-center justify-center border border-lavender-200">
        <span className="text-3xl mb-1">🧠</span>
        <span className="text-xs font-bold text-slate-700 text-center px-2 line-clamp-2">{topic}</span>
      </div>
    </div>
  );
};
