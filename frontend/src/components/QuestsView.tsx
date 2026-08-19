import React, { useState } from 'react';
import { Flag, Sparkles, CheckCircle2, Clock, Award } from 'lucide-react';

interface QuestsViewProps {
  onAwardXP: (amount: number) => void;
}

interface Quest {
  id: string;
  title: string;
  description: string;
  rewardXP: number;
  progress: number;
  target: number;
  type: 'daily' | 'weekly';
  claimed?: boolean;
}

export const QuestsView: React.FC<QuestsViewProps> = ({ onAwardXP }) => {
  const [quests, setQuests] = useState<Quest[]>([
    {
      id: 'q1',
      title: 'Active Explainer',
      description: 'Submit 1 teach-back explanation with a passing score.',
      rewardXP: 50,
      progress: 1,
      target: 1,
      type: 'daily',
    },
    {
      id: 'q2',
      title: 'Rapid Fire Checks',
      description: 'Answer 3 inline quick checks or scenario challenges correctly.',
      rewardXP: 30,
      progress: 3,
      target: 3,
      type: 'daily',
    },
    {
      id: 'q3',
      title: 'Curious Explorer',
      description: 'Start a custom mission on a topic of your own choice.',
      rewardXP: 40,
      progress: 0,
      target: 1,
      type: 'daily',
    },
    {
      id: 'q4',
      title: 'Feynman Marathon',
      description: 'Complete 3 full learning missions across any subject.',
      rewardXP: 120,
      progress: 2,
      target: 3,
      type: 'weekly',
    },
    {
      id: 'q5',
      title: 'High Scorer',
      description: 'Score 90% or higher (Concept Master tier) on any mission.',
      rewardXP: 100,
      progress: 1,
      target: 1,
      type: 'weekly',
    },
  ]);

  const handleClaim = (questId: string, amount: number) => {
    setQuests((prev) =>
      prev.map((q) => (q.id === questId ? { ...q, claimed: true } : q))
    );
    onAwardXP(amount);
  };

  const dailyQuests = quests.filter((q) => q.type === 'daily');
  const weeklyQuests = quests.filter((q) => q.type === 'weekly');

  return (
    <div className="w-full space-y-6 animate-pop-in pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <span>Quests & Missions</span>
            <Flag className="w-6 h-6 text-lavender-600" />
          </h1>
          <p className="text-sm text-slate-500 font-medium mt-1">
            Complete daily active recall goals to level up your mastery and earn XP.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold text-slate-500 bg-white border border-slate-200 px-3.5 py-1.5 rounded-xl shadow-2xs">
          <Clock className="w-4 h-4 text-slate-400" />
          <span>Resets in: 12h 45m</span>
        </div>
      </div>

      {/* Daily Quests Section */}
      <div className="space-y-4">
        <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
          <span>⚡ Daily Quests</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {dailyQuests.map((quest) => {
            const isCompleted = quest.progress >= quest.target;
            const percent = Math.min(100, Math.round((quest.progress / quest.target) * 100));

            return (
              <div
                key={quest.id}
                className="bg-white rounded-3xl p-5 border border-lavender-100 shadow-soft flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-lavender-600 bg-lavender-50 px-2 py-0.5 rounded-md">
                      Daily
                    </span>
                    <span className="text-xs font-black text-amber-600 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      +{quest.rewardXP} XP
                    </span>
                  </div>

                  <h3 className="font-black text-slate-900 text-sm mb-1">{quest.title}</h3>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed mb-4">
                    {quest.description}
                  </p>
                </div>

                <div className="space-y-3 pt-2 border-t border-slate-100">
                  <div className="flex justify-between text-xs font-bold text-slate-500">
                    <span>Progress</span>
                    <span>{quest.progress} / {quest.target}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        isCompleted ? 'bg-emerald-500' : 'bg-lavender-600'
                      }`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>

                  {quest.claimed ? (
                    <button
                      disabled
                      className="w-full py-2.5 rounded-xl bg-slate-100 text-slate-400 text-xs font-black flex items-center justify-center gap-1.5 cursor-not-allowed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      Claimed
                    </button>
                  ) : isCompleted ? (
                    <button
                      onClick={() => handleClaim(quest.id, quest.rewardXP)}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white text-xs font-black flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/25 transition cursor-pointer active:scale-95"
                    >
                      <Award className="w-4 h-4" />
                      Claim +{quest.rewardXP} XP
                    </button>
                  ) : (
                    <button
                      disabled
                      className="w-full py-2.5 rounded-xl bg-slate-100 text-slate-400 text-xs font-bold flex items-center justify-center cursor-not-allowed"
                    >
                      In Progress
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Weekly Quests Section */}
      <div className="space-y-4 pt-4">
        <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
          <span>🏆 Weekly Challenges</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {weeklyQuests.map((quest) => {
            const isCompleted = quest.progress >= quest.target;
            const percent = Math.min(100, Math.round((quest.progress / quest.target) * 100));

            return (
              <div
                key={quest.id}
                className="bg-white rounded-3xl p-6 border border-lavender-100 shadow-soft flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-softblue-700 bg-softblue-50 px-2.5 py-0.5 rounded-md">
                      Weekly
                    </span>
                    <span className="text-sm font-black text-amber-600 flex items-center gap-1">
                      <Sparkles className="w-4 h-4" />
                      +{quest.rewardXP} XP
                    </span>
                  </div>

                  <h3 className="font-black text-slate-900 text-base mb-1">{quest.title}</h3>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed mb-4">
                    {quest.description}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-slate-100">
                  <div className="flex justify-between text-xs font-bold text-slate-500">
                    <span>Progress</span>
                    <span>{quest.progress} / {quest.target}</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        isCompleted ? 'bg-emerald-500' : 'bg-softblue-500'
                      }`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>

                  {quest.claimed ? (
                    <button
                      disabled
                      className="w-full py-2.5 rounded-xl bg-slate-100 text-slate-400 text-xs font-black flex items-center justify-center gap-1.5 cursor-not-allowed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      Claimed
                    </button>
                  ) : isCompleted ? (
                    <button
                      onClick={() => handleClaim(quest.id, quest.rewardXP)}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white text-xs font-black flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/25 transition cursor-pointer active:scale-95"
                    >
                      <Award className="w-4 h-4" />
                      Claim +{quest.rewardXP} XP
                    </button>
                  ) : (
                    <button
                      disabled
                      className="w-full py-2.5 rounded-xl bg-slate-100 text-slate-400 text-xs font-bold flex items-center justify-center cursor-not-allowed"
                    >
                      In Progress ({quest.progress}/{quest.target})
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
