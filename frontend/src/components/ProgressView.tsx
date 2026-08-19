import React from 'react';
import { Award, Flame, Target, TrendingUp, CheckCircle2, BookOpen, Clock, Zap } from 'lucide-react';
import { UserProfile } from '../types';

interface ProgressViewProps {
  user: UserProfile | null;
  xp: number;
  onStartMission: (topic: string) => void;
}

export const ProgressView: React.FC<ProgressViewProps> = ({ user, xp, onStartMission }) => {
  const stats = [
    { label: 'Total XP Earned', value: `${xp} XP`, icon: Award, color: 'text-amber-600 bg-amber-50 border-amber-200' },
    { label: 'Active Streak', value: '5 Days 🔥', icon: Flame, color: 'text-orange-600 bg-orange-50 border-orange-200' },
    { label: 'Concepts Mastered', value: '8 Topics', icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
    { label: 'Avg. Accuracy', value: '88%', icon: Target, color: 'text-blue-600 bg-blue-50 border-blue-200' },
  ];

  const recentMissions = [
    { title: 'Binary Search Trees', category: 'Computer Science', score: 92, level: 'Concept Master', date: 'Today' },
    { title: 'HTTP APIs & REST', category: 'Web Architecture', score: 85, level: 'Strong Understanding', date: 'Yesterday' },
    { title: 'Photosynthesis', category: 'Biology', score: 90, level: 'Concept Master', date: '3 days ago' },
    { title: 'Dynamic Programming', category: 'Algorithms', score: 78, level: 'Strong Understanding', date: '5 days ago' },
  ];

  const skillBreakdown = [
    { skill: 'Computer Science & Algorithms', progress: 85, color: 'bg-lavender-600' },
    { skill: 'System Design & APIs', progress: 70, color: 'bg-softblue-500' },
    { skill: 'Natural Sciences', progress: 92, color: 'bg-softgreen-500' },
    { skill: 'Logical & Mathematical Reasoning', progress: 65, color: 'bg-amber-500' },
  ];

  return (
    <div className="w-full space-y-6 animate-pop-in pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <span>Learning Progress & Analytics</span>
            <TrendingUp className="w-6 h-6 text-lavender-600" />
          </h1>
          <p className="text-sm text-slate-500 font-medium mt-1">
            Track your active recall mastery and learning velocity, {user?.name || 'Learner'}.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-500 bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-2xs">
            Weekly Goal: 80% Completed
          </span>
        </div>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-soft flex items-center gap-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${stat.color} flex-shrink-0`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">{stat.label}</p>
                <p className="text-xl font-black text-slate-900 tracking-tight mt-0.5">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Grid: Weekly Activity & Skill Mastery */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Weekly Study Activity Chart */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-lavender-100 shadow-soft space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
              <Clock className="w-4 h-4 text-lavender-600" />
              <span>Weekly Active Recall Sessions</span>
            </h3>
            <span className="text-xs font-bold text-lavender-600 bg-lavender-50 px-2.5 py-1 rounded-lg">
              This Week
            </span>
          </div>

          <div className="grid grid-cols-7 gap-2 pt-4 items-end h-44">
            {[
              { day: 'Mon', xp: 45, height: '45%' },
              { day: 'Tue', xp: 80, height: '75%' },
              { day: 'Wed', xp: 120, height: '95%' },
              { day: 'Thu', xp: 60, height: '55%' },
              { day: 'Fri', xp: 95, height: '85%' },
              { day: 'Sat', xp: 110, height: '90%' },
              { day: 'Sun', xp: 30, height: '30%', isToday: true },
            ].map((d, idx) => (
              <div key={idx} className="flex flex-col items-center gap-2 h-full justify-end group">
                <div className="text-[10px] font-mono text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity font-bold">
                  +{d.xp}XP
                </div>
                <div className="w-full max-w-[32px] bg-lavender-100 rounded-xl overflow-hidden flex items-end h-28">
                  <div
                    className={`w-full rounded-xl transition-all ${
                      d.isToday
                        ? 'bg-gradient-to-t from-lavender-600 to-softblue-500 shadow-md shadow-lavender-500/30'
                        : 'bg-lavender-500 hover:bg-lavender-600'
                    }`}
                    style={{ height: d.height }}
                  />
                </div>
                <span className={`text-xs font-bold ${d.isToday ? 'text-lavender-700 font-black' : 'text-slate-500'}`}>
                  {d.day}
                </span>
              </div>
            ))}
          </div>

          <p className="text-xs text-slate-500 font-medium pt-2 border-t border-slate-100">
            🔥 You're on track! Keep teaching concepts back to solidify long-term neural connections.
          </p>
        </div>

        {/* Right: Skill Distribution */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-lavender-100 shadow-soft space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="font-black text-slate-900 text-base flex items-center gap-2 mb-4">
              <Zap className="w-4 h-4 text-amber-500" />
              <span>Skill Mastery Breakdown</span>
            </h3>

            <div className="space-y-3.5">
              {skillBreakdown.map((item, i) => (
                <div key={i} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold text-slate-700">
                    <span>{item.skill}</span>
                    <span className="text-slate-900 font-black">{item.progress}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-lavender-50 rounded-2xl p-3.5 border border-lavender-200 mt-4">
            <p className="text-xs text-lavender-900 font-bold">
              💡 Feynman Insight:
            </p>
            <p className="text-[11px] text-lavender-800 font-medium mt-0.5">
              Teaching complex ideas in plain English boosts retention by up to 90%.
            </p>
          </div>
        </div>
      </div>

      {/* Recent Missions Table */}
      <div className="bg-white rounded-3xl p-6 border border-lavender-100 shadow-soft space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-softblue-500" />
            <span>Recent Learning Missions</span>
          </h3>
          <span className="text-xs font-bold text-slate-400">Showing last 4</span>
        </div>

        <div className="divide-y divide-slate-100">
          {recentMissions.map((item, i) => (
            <div key={i} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-lavender-50 border border-lavender-100 flex items-center justify-center text-lg">
                  🎓
                </div>
                <div>
                  <h4 className="text-sm font-black text-slate-900">{item.title}</h4>
                  <p className="text-xs text-slate-400 font-medium">{item.category} • {item.date}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-black text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                  {item.level} ({item.score}%)
                </span>
                <button
                  onClick={() => onStartMission(item.title)}
                  className="text-xs font-bold text-lavender-600 hover:text-lavender-800 bg-lavender-50 hover:bg-lavender-100 px-3 py-1.5 rounded-xl transition cursor-pointer"
                >
                  Review Again
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
