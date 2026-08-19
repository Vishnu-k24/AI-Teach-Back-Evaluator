import React, { useState } from 'react';
import { Award, CheckCircle2, Circle, Target, Lock, Home, AlertTriangle } from 'lucide-react';
import { LearningStage } from '../types';

interface MissionSidebarProps {
  topic: string;
  currentStage: LearningStage;
  maxUnlockedStageIndex?: number;
  xp: number;
  onNavigateStage: (stage: LearningStage) => void;
  onExitMission: () => void;
}

const STAGES: { id: LearningStage; label: string }[] = [
  { id: 'big_picture', label: 'Understand' },
  { id: 'breakdown', label: 'Step-by-Step' },
  { id: 'example', label: 'Challenge' },
  { id: 'challenges', label: 'Teach Back' },
  { id: 'teach', label: 'Master' },
];

export const MissionSidebar: React.FC<MissionSidebarProps> = ({
  topic,
  currentStage,
  maxUnlockedStageIndex = 0,
  xp,
  onNavigateStage,
  onExitMission,
}) => {
  const [showConfirmExit, setShowConfirmExit] = useState(false);
  const currentIdx = STAGES.findIndex((s) => s.id === currentStage);

  return (
    <>
      <div className="w-full lg:w-56 bg-white rounded-3xl p-5 border border-lavender-100 shadow-soft flex flex-col gap-5 flex-shrink-0">
        {/* Mission Title */}
        <div className="border-b border-slate-100 pb-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-widest text-lavender-600">
              Active Mission
            </span>
            <button
              onClick={() => setShowConfirmExit(true)}
              title="Return to Home Dashboard"
              className="p-1 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
            >
              <Home className="w-4 h-4" />
            </button>
          </div>

          <h3 className="text-sm font-black text-slate-900 mt-1 line-clamp-2">
            {topic}
          </h3>
          <span className="text-[11px] text-slate-500 font-semibold">
            Stage {Math.max(1, currentIdx + 1)} of 5
          </span>
        </div>

        {/* Mission Progress Stepper */}
        <div>
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">
            Mission Progress
          </span>
          <div className="space-y-1">
            {STAGES.map((s, idx) => {
              const isCompleted = currentIdx > idx || maxUnlockedStageIndex > idx;
              const isCurrent = currentIdx === idx;
              const isLocked = idx > maxUnlockedStageIndex;

              return (
                <button
                  key={s.id}
                  disabled={isLocked}
                  onClick={() => !isLocked && onNavigateStage(s.id)}
                  title={isLocked ? 'Complete the previous lesson stage to unlock' : undefined}
                  className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs font-bold transition text-left ${
                    isLocked
                      ? 'text-slate-300 bg-slate-50/50 cursor-not-allowed opacity-75'
                      : isCurrent
                      ? 'bg-lavender-600 text-white shadow-xs cursor-pointer'
                      : isCompleted
                      ? 'text-lavender-800 hover:bg-lavender-50 cursor-pointer'
                      : 'text-slate-500 hover:bg-slate-50 cursor-pointer'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {isCompleted && !isCurrent ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    ) : isCurrent ? (
                      <span className="w-4 h-4 rounded-full bg-white text-lavender-700 text-[9px] font-black flex items-center justify-center flex-shrink-0">
                        {idx + 1}
                      </span>
                    ) : isLocked ? (
                      <Lock className="w-3.5 h-3.5 text-slate-300 flex-shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-slate-300 flex-shrink-0" />
                    )}
                    <span className={isLocked ? 'text-slate-400' : ''}>{s.label}</span>
                  </div>

                  {isLocked && (
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tight">
                      Locked
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block">
            Quick Stats
          </span>

          <div className="flex items-center justify-between text-xs font-bold text-slate-700">
            <span className="flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
              XP Earned
            </span>
            <span className="font-mono text-slate-900">{xp}</span>
          </div>

          <div className="flex items-center justify-between text-xs font-bold text-slate-700">
            <span className="flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-softblue-500" />
              Unlocked
            </span>
            <span className="font-mono text-slate-900">{maxUnlockedStageIndex + 1}/5</span>
          </div>
        </div>

        {/* Exit Button */}
        <button
          onClick={() => setShowConfirmExit(true)}
          className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-slate-600 hover:text-red-600 hover:bg-red-50 hover:border-red-200 text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer"
        >
          <Home className="w-3.5 h-3.5" />
          <span>Exit to Home</span>
        </button>
      </div>

      {/* CONFIRMATION MODAL BEFORE EXIT */}
      {showConfirmExit && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-lavender-100 space-y-4 animate-pop-in text-center">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto shadow-xs">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <div className="space-y-1.5">
              <h3 className="font-black text-slate-900 text-base">
                Exit Active Mission?
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                Are you sure you want to leave <strong>{topic}</strong>? Your current unsaved session progress and draft explanation will not be saved.
              </p>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setShowConfirmExit(false)}
                className="flex-1 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition cursor-pointer"
              >
                Stay in Mission
              </button>
              <button
                onClick={() => {
                  setShowConfirmExit(false);
                  onExitMission();
                }}
                className="flex-1 py-2.5 px-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-black shadow-md shadow-red-500/25 transition cursor-pointer"
              >
                Yes, Exit to Home
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
