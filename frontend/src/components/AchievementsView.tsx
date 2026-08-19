import React from 'react';
import { Award, Sparkles, CheckCircle2, Lock } from 'lucide-react';

interface AchievementsViewProps {
  xp: number;
}

interface BadgeItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: string;
  unlocked: boolean;
  progress: number;
  maxProgress: number;
  xpReward: number;
}

export const AchievementsView: React.FC<AchievementsViewProps> = () => {
  const badges: BadgeItem[] = [
    {
      id: 'feynman-1',
      title: 'Feynman Apprentice',
      description: 'Complete your first teach-back explanation with a score of 75% or higher.',
      icon: '🧠',
      category: 'Mastery',
      unlocked: true,
      progress: 1,
      maxProgress: 1,
      xpReward: 50,
    },
    {
      id: 'streak-5',
      title: 'Streak Flame 5',
      description: 'Maintain a learning streak of 5 consecutive days.',
      icon: '🔥',
      category: 'Consistency',
      unlocked: true,
      progress: 5,
      maxProgress: 5,
      xpReward: 75,
    },
    {
      id: 'quiz-master',
      title: 'Quick Check Prodigy',
      description: 'Answer 10 mini challenges and quick checks correctly on your first attempt.',
      icon: '⚡',
      category: 'Challenges',
      unlocked: true,
      progress: 10,
      maxProgress: 10,
      xpReward: 60,
    },
    {
      id: 'tree-climber',
      title: 'Data Structure Master',
      description: 'Master Binary Search Trees, Arrays, and Dynamic Programming.',
      icon: '🌲',
      category: 'Computer Science',
      unlocked: false,
      progress: 2,
      maxProgress: 3,
      xpReward: 120,
    },
    {
      id: 'polymath',
      title: 'Cross-Disciplinary Polymath',
      description: 'Complete missions in Computer Science, Biology, and Physics.',
      icon: '🌐',
      category: 'Exploration',
      unlocked: false,
      progress: 2,
      maxProgress: 3,
      xpReward: 150,
    },
    {
      id: 'perfect-score',
      title: 'Flawless Feynman',
      description: 'Earn a 100/100 score on a Teach-Back active recall mission.',
      icon: '🏆',
      category: 'Mastery',
      unlocked: false,
      progress: 92,
      maxProgress: 100,
      xpReward: 200,
    },
  ];

  const unlockedCount = badges.filter((b) => b.unlocked).length;

  return (
    <div className="w-full space-y-6 animate-pop-in pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <span>Badges & Achievements</span>
            <Award className="w-6 h-6 text-amber-500" />
          </h1>
          <p className="text-sm text-slate-500 font-medium mt-1">
            Unlock trophies and showcase your deep conceptual comprehension.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-black text-lavender-700 bg-lavender-50 border border-lavender-200 px-3.5 py-1.5 rounded-xl shadow-2xs">
            {unlockedCount} / {badges.length} Badges Unlocked
          </span>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {badges.map((badge) => {
          const percent = Math.min(100, Math.round((badge.progress / badge.maxProgress) * 100));

          return (
            <div
              key={badge.id}
              className={`rounded-3xl p-6 border transition-all flex flex-col justify-between ${
                badge.unlocked
                  ? 'bg-white border-amber-200 shadow-soft ring-1 ring-amber-100'
                  : 'bg-slate-50/70 border-slate-200 opacity-90'
              }`}
            >
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-xs border ${
                    badge.unlocked ? 'bg-amber-50 border-amber-300' : 'bg-slate-200 border-slate-300 grayscale'
                  }`}>
                    {badge.icon}
                  </div>

                  <div className="flex items-center gap-1.5">
                    {badge.unlocked ? (
                      <span className="flex items-center gap-1 text-[10px] font-black text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        UNLOCKED
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-[10px] font-black text-slate-500 bg-slate-200 px-2.5 py-1 rounded-full">
                        <Lock className="w-3 h-3 text-slate-500" />
                        LOCKED
                      </span>
                    )}
                  </div>
                </div>

                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  {badge.category}
                </span>
                <h3 className="text-base font-black text-slate-900 mt-0.5 mb-1.5">
                  {badge.title}
                </h3>
                <p className="text-xs text-slate-500 font-medium leading-relaxed mb-4">
                  {badge.description}
                </p>
              </div>

              {/* Progress & Reward */}
              <div className="pt-3 border-t border-slate-100 space-y-2">
                <div className="flex justify-between text-xs font-bold text-slate-600">
                  <span>Progress</span>
                  <span>{badge.progress} / {badge.maxProgress}</span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      badge.unlocked ? 'bg-amber-500' : 'bg-lavender-500'
                    }`}
                    style={{ width: `${percent}%` }}
                  />
                </div>

                <div className="flex items-center justify-between pt-1 text-[11px] font-bold">
                  <span className="text-slate-400">Reward</span>
                  <span className="text-amber-600 font-black flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    +{badge.xpReward} XP
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
