import React, { useState } from 'react';
import { Send, ArrowLeft, Sparkles, CheckCircle2, AlertCircle, Award, BookOpen } from 'lucide-react';
import { LearningMission } from '../types';

interface Stage5TeachBackProps {
  mission: LearningMission;
  initialExplanation?: string;
  onSubmit: (explanation: string) => void;
  onPrev: () => void;
  isLoading: boolean;
}

const MIN_CHARACTERS = 100;

export const Stage5TeachBack: React.FC<Stage5TeachBackProps> = ({
  mission,
  initialExplanation = '',
  onSubmit,
  onPrev,
  isLoading,
}) => {
  const [explanation, setExplanation] = useState(initialExplanation);

  const charCount = explanation.trim().length;
  const isSufficient = charCount >= MIN_CHARACTERS;
  const progressPercent = Math.min(100, Math.round((charCount / MIN_CHARACTERS) * 100));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSufficient && !isLoading) {
      onSubmit(explanation.trim());
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto animate-pop-in space-y-6 pb-12">
      {/* Header Banner */}
      <div className="flex items-center justify-between">
        <button
          onClick={onPrev}
          disabled={isLoading}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-2xs transition disabled:opacity-50"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Review Challenges</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xs font-black uppercase tracking-wider text-lavender-800 bg-lavender-100 border border-lavender-200 px-3 py-1 rounded-full">
            Stage 5 of 5 • Active Teach-Back
          </span>
          <div className="flex items-center gap-1 text-xs font-bold text-amber-900 bg-softyellow-100 border border-softyellow-300 px-2.5 py-1 rounded-full shadow-2xs">
            <Award className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
            <span>+30 to +50 XP</span>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="bg-white rounded-3xl p-6 sm:p-9 shadow-soft border border-lavender-100 space-y-6">
        <div>
          <div className="flex items-center gap-2 text-lavender-600 mb-1.5 font-bold text-xs uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-lavender-500" />
            <span>Mastery Mission</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Now it's your turn.
          </h2>
          <p className="text-base text-slate-600 mt-1.5 leading-relaxed font-normal">
            Explain <span className="font-extrabold text-slate-900">{mission.topic}</span> in your own words as if you were teaching it to a complete beginner.
          </p>
        </div>

        {/* Quick Reference Concepts Pill Tray */}
        <div className="p-4 sm:p-5 rounded-2xl bg-lavender-50/70 border border-lavender-200 space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-lavender-900">
            <BookOpen className="w-4 h-4 text-lavender-600" />
            <span>Key Ideas to Touch Upon:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {mission.concepts.map((c, i) => (
              <span
                key={i}
                className="text-xs bg-white text-lavender-900 font-bold px-3 py-1 rounded-xl border border-lavender-200 shadow-2xs"
              >
                {c.title}
              </span>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="teachback-textarea" className="sr-only">
              Your teach-back explanation
            </label>
            <textarea
              id="teachback-textarea"
              rows={8}
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              placeholder={`Teach ${mission.topic} in your own words...\n\nIdeas to include:\n1. What is the big picture idea?\n2. What are the key rules or parts?\n3. Can you give a simple real-world analogy or step-by-step example?`}
              disabled={isLoading}
              className="w-full p-5 rounded-2xl border-2 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-lavender-200 focus:border-lavender-500 text-base leading-relaxed resize-y shadow-inner transition disabled:bg-slate-50 disabled:cursor-not-allowed font-medium"
            />
          </div>

          {/* Real-time Character Counter & Indicator */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <div>
              {isSufficient ? (
                <span className="inline-flex items-center gap-2 font-black text-softgreen-800 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-softgreen-600" />
                  Unlocked! Ready for comprehensive AI mentor evaluation.
                </span>
              ) : (
                <span className="inline-flex items-center gap-2 font-bold text-amber-800 text-sm">
                  <AlertCircle className="w-5 h-5 text-amber-500" />
                  {MIN_CHARACTERS - charCount} more characters needed to unlock evaluation
                </span>
              )}
            </div>

            <div className="flex items-center gap-2.5 font-mono text-slate-700 self-end sm:self-auto text-xs font-bold">
              <span>{charCount} / {MIN_CHARACTERS} min</span>
              <div className="w-24 h-3 bg-slate-200 rounded-full overflow-hidden border border-slate-300">
                <div
                  className={`h-full transition-all duration-300 ${
                    isSufficient ? 'bg-softgreen-500' : 'bg-amber-400'
                  }`}
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* PROMINENT SUBMIT ACTION FOOTER */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={!isSufficient || isLoading}
              className="w-full py-4 px-8 rounded-2xl font-black text-white bg-gradient-to-r from-lavender-600 to-softblue-500 hover:from-lavender-700 hover:to-softblue-600 active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-lavender-300 transition-all shadow-lg shadow-lavender-500/30 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-3 text-lg group cursor-pointer"
            >
              <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              <span>Let's see what you've got →</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
