import React from 'react';
import { ArrowRight, Sparkles, Lightbulb, Globe, Compass, BookOpen } from 'lucide-react';
import { BigPicture } from '../types';
import { InteractiveDiagram } from './InteractiveDiagram';

interface Stage1BigPictureProps {
  topic: string;
  bigPicture: BigPicture;
  onNext: () => void;
  onBackToTopic: () => void;
}

// Topic-specific metadata helper to ensure every topic has tailored Simple Rule, Real World Uses, and Analogy titles
function getTopicDetails(topic: string, bigPicture: BigPicture) {
  const lower = topic.toLowerCase();

  let simpleRule = bigPicture.simple_rule || '';
  let whyItMatters = bigPicture.why_it_matters || 'Enables efficient, predictable operations and scalable problem solving.';
  let realWorldUse = bigPicture.real_world_use || 'Modern Software, Cloud Systems & Scientific Research';
  let analogyTitle = bigPicture.analogy_title || 'Real-World Mental Analogy';

  if (!simpleRule) {
    if (lower.includes('binary search') || lower.includes('bst') || lower.includes('tree')) {
      simpleRule = 'Left child < Node < Right child';
      realWorldUse = 'Databases, Autocomplete & Compilers';
      analogyTitle = 'Think of an organized library 📚';
    } else if (lower.includes('api') || lower.includes('http') || lower.includes('rest')) {
      simpleRule = 'Client Request → Server Response';
      realWorldUse = 'Mobile Apps, Web Backends & Cloud Microservices';
      analogyTitle = 'Think of a restaurant waiter 🍽️';
    } else if (lower.includes('photosynthesis') || lower.includes('plant')) {
      simpleRule = 'Light + H2O + CO2 → Glucose + O2';
      realWorldUse = 'Global Carbon Cycle, Agriculture & Biofuels';
      analogyTitle = 'Think of a solar-powered kitchen ☀️🍃';
    } else if (lower.includes('array') || lower.includes('hash')) {
      simpleRule = 'Key → Hash Function → Direct Memory Index O(1)';
      realWorldUse = 'Database Indexing, Caching & User Dictionaries';
      analogyTitle = 'Think of assigned lockers in a school 🗄️';
    } else if (lower.includes('recursion')) {
      simpleRule = 'Base Case + Self-Calling Subproblem';
      realWorldUse = 'Directory Walkers, JSON Parsers & Graph Traversal';
      analogyTitle = 'Think of Russian nesting dolls 🪆';
    } else if (lower.includes('dynamic program')) {
      simpleRule = 'Optimal Substructure + Memoize Overlapping Subproblems';
      realWorldUse = 'GPS Route Optimization, Bioinformatics & Finance';
      analogyTitle = 'Think of taking notes so you never re-solve a riddle 📝';
    } else if (lower.includes('machine learning') || lower.includes('neural')) {
      simpleRule = 'Prediction = Inputs × Weights; Adjust via Error Gradients';
      realWorldUse = 'Computer Vision, ChatGPT, Self-Driving & Medical AI';
      analogyTitle = 'Think of learning archery by adjusting your aim each shot 🏹';
    } else if (lower.includes('newton') || lower.includes('motion') || lower.includes('physics')) {
      simpleRule = 'Force = Mass × Acceleration (F = m · a)';
      realWorldUse = 'Rocket Propulsion, Automotive Safety & Satellite Orbits';
      analogyTitle = 'Think of pushing a heavy shopping cart 🛒';
    } else if (lower.includes('dna') || lower.includes('gene')) {
      simpleRule = 'Base Pairing Rule: A binds with T, C binds with G';
      realWorldUse = 'Genetic Engineering, Forensics & mRNA Vaccines';
      analogyTitle = 'Think of unzipping a zipper and making a matching copy 🧬';
    } else if (lower.includes('bayes') || lower.includes('probability')) {
      simpleRule = 'Prior Probability + New Evidence → Posterior Certainty';
      realWorldUse = 'Spam Filters, Medical Screening & Machine Learning';
      analogyTitle = 'Think of updating your guess when a detective finds a clue 🔍';
    } else if (lower.includes('supply') || lower.includes('demand') || lower.includes('market')) {
      simpleRule = 'High Demand + Low Supply = Price Rises; and vice versa';
      realWorldUse = 'Stock Markets, Dynamic Airline Pricing & Commodity Trading';
      analogyTitle = 'Think of an auction with eager bidders 🏷️';
    } else if (lower.includes('blockchain') || lower.includes('crypto')) {
      simpleRule = 'Every block securely stores the cryptographic hash of the previous block';
      realWorldUse = 'Cryptocurrencies, Smart Contracts & Supply Chain Verification';
      analogyTitle = 'Think of a public notary logbook everyone holds a copy of ⛓️';
    } else if (lower.includes('docker') || lower.includes('container')) {
      simpleRule = 'Package Code + Runtime Dependencies into a portable sandbox';
      realWorldUse = 'Cloud Infrastructure, Kubernetes & Continuous Deployment';
      analogyTitle = 'Think of standardized shipping containers on cargo ships 🚢';
    } else if (lower.includes('quantum')) {
      simpleRule = 'Superposition: |ψ⟩ = α|0⟩ + β|1⟩ until measured';
      realWorldUse = 'Quantum Cryptography, Molecular Simulation & Optimization';
      analogyTitle = 'Think of a spinning coin in both heads and tails states at once 🪙';
    } else {
      simpleRule = bigPicture.mental_model || `Foundational systematic principle of ${topic}`;
      analogyTitle = `Think of ${topic} in everyday life 💡`;
    }
  }

  return { simpleRule, whyItMatters, realWorldUse, analogyTitle };
}

// Render dynamic topic SVG illustration for analogy
function renderAnalogyIllustration(topic: string) {
  const lower = topic.toLowerCase();

  if (lower.includes('api') || lower.includes('http') || lower.includes('rest')) {
    return (
      <svg viewBox="0 0 120 100" className="w-28 h-24">
        <rect x="10" y="25" width="30" height="50" rx="6" fill="#3B82F6" />
        <text x="25" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="bold">Client</text>
        <rect x="80" y="25" width="30" height="50" rx="6" fill="#8B5CF6" />
        <text x="95" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="bold">Server</text>
        {/* Waiter in middle */}
        <circle cx="60" cy="38" r="8" fill="#FED7AA" />
        <rect x="54" y="46" width="12" height="24" rx="2" fill="#1E293B" />
        <path d="M40 45 L54 45" stroke="#3B82F6" strokeWidth="2" strokeDasharray="2 2" />
        <path d="M66 55 L80 55" stroke="#10B981" strokeWidth="2" strokeDasharray="2 2" />
      </svg>
    );
  }

  if (lower.includes('photo') || lower.includes('plant') || lower.includes('bio')) {
    return (
      <svg viewBox="0 0 120 100" className="w-28 h-24">
        <circle cx="25" cy="25" r="14" fill="#FBBF24" />
        <ellipse cx="65" cy="55" rx="35" ry="20" fill="#10B981" />
        <path d="M35 32 Q50 45, 60 50" stroke="#F59E0B" strokeWidth="2" fill="none" />
        <text x="65" y="58" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="900">Chloroplast</text>
        <text x="95" y="40" fill="#059669" fontSize="8" fontWeight="bold">+ O2</text>
      </svg>
    );
  }

  if (lower.includes('recursion') || lower.includes('dynamic')) {
    return (
      <svg viewBox="0 0 120 100" className="w-28 h-24">
        <rect x="15" y="20" width="90" height="65" rx="10" fill="#DDD6FE" stroke="#8B5CF6" strokeWidth="2" />
        <rect x="30" y="32" width="60" height="45" rx="8" fill="#C4B5FD" stroke="#7C3AED" strokeWidth="2" />
        <rect x="45" y="44" width="30" height="25" rx="6" fill="#7C3AED" />
        <text x="60" y="60" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontWeight="bold">Base</text>
      </svg>
    );
  }

  // Default: Library / BST Bookshelf illustration
  return (
    <svg viewBox="0 0 120 100" className="w-28 h-24">
      <rect x="5" y="20" width="25" height="60" rx="3" fill="#D4A76A" />
      <rect x="8" y="24" width="7" height="52" rx="1" fill="#EF4444" />
      <rect x="16" y="28" width="6" height="48" rx="1" fill="#3B82F6" />
      <rect x="23" y="24" width="5" height="52" rx="1" fill="#10B981" />

      <rect x="90" y="20" width="25" height="60" rx="3" fill="#D4A76A" />
      <rect x="93" y="24" width="6" height="52" rx="1" fill="#F59E0B" />
      <rect x="100" y="28" width="7" height="48" rx="1" fill="#8B5CF6" />
      <rect x="108" y="24" width="5" height="52" rx="1" fill="#EC4899" />

      {/* Center avatar */}
      <circle cx="60" cy="35" r="10" fill="#FED7AA" />
      <path d="M50 34 C50 25, 70 25, 70 34" fill="#1E293B" />
      <circle cx="56" cy="34" r="1.5" fill="#1E293B" />
      <circle cx="64" cy="34" r="1.5" fill="#1E293B" />
      <rect x="48" y="45" width="24" height="25" rx="4" fill="#7C3AED" />
      <circle cx="60" cy="15" r="8" fill="#7C3AED" />
      <text x="60" y="19" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="900">💡</text>
    </svg>
  );
}

export const Stage1BigPicture: React.FC<Stage1BigPictureProps> = ({
  topic,
  bigPicture,
  onNext,
}) => {
  const details = getTopicDetails(topic, bigPicture);

  return (
    <div className="w-full space-y-5 animate-pop-in">
      {/* Main Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-soft border border-lavender-100 space-y-6">

        {/* Top: Title + Diagram Side by Side */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-lavender-600 font-black text-[11px] uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>THE BIG PICTURE</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Let's make {topic} simple! 🧠
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
              {bigPicture.one_sentence}
            </p>

            {/* 3 Dynamic Feature Cards Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="p-3.5 rounded-2xl bg-lavender-50 border border-lavender-200 flex flex-col justify-between">
                <div className="flex items-center gap-1.5 text-[11px] font-black text-lavender-800 mb-1">
                  <span>🔹</span>
                  <span>Simple Rule</span>
                </div>
                <p className="text-[11px] text-slate-700 font-bold leading-snug">
                  {details.simpleRule}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-softblue-50 border border-softblue-200 flex flex-col justify-between">
                <div className="flex items-center gap-1.5 text-[11px] font-black text-softblue-800 mb-1">
                  <Lightbulb className="w-3.5 h-3.5 text-softblue-500" />
                  <span>Why It Matters</span>
                </div>
                <p className="text-[11px] text-slate-700 font-medium leading-snug line-clamp-3">
                  {details.whyItMatters}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-softyellow-50 border border-softyellow-200 flex flex-col justify-between">
                <div className="flex items-center gap-1.5 text-[11px] font-black text-amber-800 mb-1">
                  <Globe className="w-3.5 h-3.5 text-amber-500" />
                  <span>Real World Use</span>
                </div>
                <p className="text-[11px] text-slate-700 font-medium leading-snug">
                  {details.realWorldUse}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Visual Diagram */}
          <div className="lg:col-span-5 flex justify-center items-start pt-2">
            <InteractiveDiagram topic={topic} />
          </div>
        </div>

        {/* Real-World Analogy Card + Mental Model Side by Side */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Analogy Card with Dynamic SVG Illustration */}
          <div className="lg:col-span-8 rounded-2xl border border-softyellow-200 bg-softyellow-50/80 p-5 space-y-3">
            <div className="flex items-center gap-2 text-amber-900 font-black text-[11px] uppercase tracking-widest">
              <BookOpen className="w-3.5 h-3.5 text-amber-600" />
              <span>REAL-WORLD ANALOGY</span>
            </div>

            <div className="flex items-start gap-4">
              {/* Dynamic Analogy SVG */}
              <div className="flex-shrink-0 hidden sm:block">
                {renderAnalogyIllustration(topic)}
              </div>

              <div className="flex-1">
                <h3 className="text-base sm:text-lg font-black text-slate-900 mb-1.5">
                  {details.analogyTitle}
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                  {bigPicture.analogy}
                </p>
              </div>
            </div>
          </div>

          {/* Mental Model Card */}
          <div className="lg:col-span-4 rounded-2xl border border-lavender-200 bg-lavender-50/60 p-5 flex flex-col justify-center">
            <div className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest text-lavender-800 mb-2">
              <Compass className="w-3.5 h-3.5 text-lavender-600" />
              <span>MENTAL MODEL</span>
            </div>
            <p className="text-xs text-slate-600 font-medium">
              Core Rule of Thumb:
            </p>
            <p className="text-sm sm:text-base font-black text-slate-900 mt-1 leading-snug">
              {bigPicture.mental_model}
            </p>
          </div>
        </div>
      </div>

      {/* PROMINENT NEXT ACTION FOOTER */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-soft border border-lavender-100 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <h3 className="text-base sm:text-lg font-black text-slate-900">
            Ready to dive deeper?
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Let's break this down step-by-step!
          </p>
        </div>

        <button
          onClick={onNext}
          className="w-full sm:w-auto px-8 py-3.5 rounded-2xl font-black text-white text-sm flex items-center justify-center gap-2 group transition active:scale-[0.98] shadow-md cursor-pointer"
          style={{
            background: 'linear-gradient(135deg, #7C3AED 0%, #6366F1 50%, #3B82F6 100%)',
          }}
        >
          <span>Next: Step-by-Step →</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};
