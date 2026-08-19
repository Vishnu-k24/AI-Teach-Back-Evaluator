import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, Play, Sparkles, Award } from 'lucide-react';
import { InteractiveExample } from '../types';

interface Stage3InteractiveExampleProps {
  topic: string;
  example: InteractiveExample;
  onNext: () => void;
  onPrev: () => void;
}

export const Stage3InteractiveExample: React.FC<Stage3InteractiveExampleProps> = ({
  topic,
  example,
  onNext,
  onPrev,
}) => {
  const [currentStepIdx, setCurrentStepIdx] = useState(0);

  const steps = example.steps || [];
  const currentStep = steps[currentStepIdx] || {
    step_number: 1,
    action: 'Starting Example',
    description: 'Walk through the progressive steps.',
    visual_state: '[Ready]'
  };

  const isFirstStep = currentStepIdx === 0;
  const isLastStep = currentStepIdx === steps.length - 1;

  const handleNextStep = () => {
    if (!isLastStep) {
      setCurrentStepIdx((prev) => prev + 1);
    }
  };

  const handlePrevStep = () => {
    if (!isFirstStep) {
      setCurrentStepIdx((prev) => prev - 1);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto animate-pop-in space-y-6 pb-12">
      {/* Header Banner */}
      <div className="flex items-center justify-between">
        <button
          onClick={onPrev}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-2xs transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Concepts</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xs font-black uppercase tracking-wider text-lavender-800 bg-lavender-100 border border-lavender-200 px-3 py-1 rounded-full">
            Stage 3 of 5 • Step-by-Step
          </span>
          <div className="flex items-center gap-1 text-xs font-bold text-amber-900 bg-softyellow-100 border border-softyellow-300 px-2.5 py-1 rounded-full shadow-2xs">
            <Award className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
            <span>+10 XP</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-3xl p-6 sm:p-9 shadow-soft border border-lavender-100 space-y-8">
        <div>
          <div className="flex items-center gap-2 text-lavender-600 mb-1.5 font-bold text-xs uppercase tracking-wider">
            <Play className="w-4 h-4 text-lavender-500" />
            <span>Interactive Walkthrough</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            {example.title || `See ${topic} in Action`}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-1.5 leading-relaxed font-normal">
            Step through each progressive action to see how {topic} operates in real scenarios.
          </p>
        </div>

        {/* Step Indicator Pills */}
        <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-5">
          <div className="flex items-center gap-2">
            {steps.map((step, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentStepIdx(idx)}
                className={`w-9 h-9 rounded-xl font-black text-xs flex items-center justify-center transition-all cursor-pointer ${
                  currentStepIdx === idx
                    ? 'bg-lavender-600 text-white shadow-sm scale-105'
                    : idx < currentStepIdx
                    ? 'bg-lavender-100 text-lavender-800 font-bold'
                    : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                }`}
                title={`Jump to Step ${step.step_number}`}
              >
                {step.step_number || idx + 1}
              </button>
            ))}
          </div>

          <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-lg">
            Step {currentStepIdx + 1} of {steps.length}
          </span>
        </div>

        {/* Active Step Card */}
        <div className="rounded-2xl border-2 border-lavender-200 bg-lavender-50/50 p-6 sm:p-7 space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-lavender-800 bg-white border border-lavender-200 px-3 py-1 rounded-full shadow-2xs">
              Step {currentStep.step_number || currentStepIdx + 1}: {currentStep.action}
            </span>
          </div>

          <p className="text-base sm:text-lg text-slate-900 font-bold leading-relaxed">
            {currentStep.description}
          </p>

          {/* Visual State Box */}
          {currentStep.visual_state && (
            <div className="bg-slate-900 text-emerald-400 font-mono text-xs sm:text-sm p-4 sm:p-5 rounded-2xl shadow-inner border border-slate-800 overflow-x-auto whitespace-pre leading-relaxed">
              <div className="text-[10px] text-slate-400 uppercase tracking-wider font-sans mb-2 font-black flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-emerald-400" />
                <span>Visual State Representation:</span>
              </div>
              {currentStep.visual_state}
            </div>
          )}

          {/* Step Controls */}
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={handlePrevStep}
              disabled={isFirstStep}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-700 hover:text-slate-900 bg-white border border-slate-200 px-4 py-2.5 rounded-xl transition shadow-xs disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous Step</span>
            </button>

            <button
              onClick={handleNextStep}
              disabled={isLastStep}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-lavender-800 hover:text-lavender-900 bg-white border border-lavender-300 hover:bg-lavender-50 px-4 py-2.5 rounded-xl transition shadow-xs disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <span>Next Step</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* PROMINENT NEXT ACTION FOOTER CARD */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-soft-lg border-2 border-lavender-300 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <span className="text-xs font-bold uppercase tracking-wider text-lavender-600 block">
            Understood the Example?
          </span>
          <p className="text-sm font-extrabold text-slate-900">
            Confirm your understanding with quick mini challenges
          </p>
        </div>

        <button
          onClick={onNext}
          className="w-full sm:w-auto px-8 py-4 rounded-2xl font-black text-white bg-gradient-to-r from-lavender-600 to-softblue-500 hover:from-lavender-700 hover:to-softblue-600 active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-lavender-300 transition-all shadow-md shadow-lavender-500/30 flex items-center justify-center gap-3 text-base group cursor-pointer"
        >
          <span>Next: Mini Challenges (+10 XP)</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
        </button>
      </div>
    </div>
  );
};
