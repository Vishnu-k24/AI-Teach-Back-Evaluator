import React, { useState } from 'react';
import { Trophy, Flame, Sparkles, Award } from 'lucide-react';
import { UserProfile } from '../types';

interface LeaderboardViewProps {
  user: UserProfile | null;
  xp: number;
}

interface LeaderboardUser {
  rank: number;
  name: string;
  avatar: string;
  xp: number;
  streak: number;
  badge: string;
  isCurrentUser?: boolean;
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({ user, xp }) => {
  const [leagueTab, setLeagueTab] = useState<'diamond' | 'ruby' | 'sapphire'>('diamond');

  const diamondRankings: LeaderboardUser[] = [
    { rank: 1, name: 'Elena Rostova', avatar: 'E', xp: 1420, streak: 18, badge: '🏆 Feynman Master' },
    { rank: 2, name: 'Shakthi', avatar: 'S', xp: 1190, streak: 12, badge: '⭐ Polymath' },
    { rank: 3, name: 'Tokyo', avatar: 'T', xp: 980, streak: 9, badge: '⚡ Quick Thinker' },
    { rank: 4, name: 'Vekshitha', avatar: 'V', xp: 640, streak: 6, badge: '🔥 Consistent' },
    { rank: 5, name: user?.name || 'Vishnu', avatar: (user?.name?.charAt(0) || 'V').toUpperCase(), xp: Math.max(xp, 520), streak: 7, badge: '🎯 Concept Explorer', isCurrentUser: true },
    { rank: 6, name: 'Rio', avatar: 'R', xp: 410, streak: 4, badge: '📚 Avid Learner' },
    { rank: 7, name: 'Marcus Aurelius', avatar: 'M', xp: 180, streak: 2, badge: '🧠 Deep Thinker' },
    { rank: 8, name: 'Aisha Al-Mansoor', avatar: 'A', xp: 150, streak: 3, badge: '✨ Curious Mind' },
  ];

  return (
    <div className="w-full space-y-6 animate-pop-in pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <span>Global League Standings</span>
            <Trophy className="w-6 h-6 text-amber-500" />
          </h1>
          <p className="text-sm text-slate-500 font-medium mt-1">
            Compete with students worldwide who master concepts by teaching them.
          </p>
        </div>

        {/* League Selector */}
        <div className="flex items-center bg-white border border-slate-200 p-1 rounded-2xl shadow-2xs">
          <button
            onClick={() => setLeagueTab('diamond')}
            className={`px-3 py-1.5 rounded-xl text-xs font-black transition cursor-pointer ${
              leagueTab === 'diamond'
                ? 'bg-lavender-600 text-white shadow-xs'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            💎 Diamond League
          </button>
          <button
            onClick={() => setLeagueTab('ruby')}
            className={`px-3 py-1.5 rounded-xl text-xs font-black transition cursor-pointer ${
              leagueTab === 'ruby'
                ? 'bg-red-500 text-white shadow-xs'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            🔴 Ruby
          </button>
          <button
            onClick={() => setLeagueTab('sapphire')}
            className={`px-3 py-1.5 rounded-xl text-xs font-black transition cursor-pointer ${
              leagueTab === 'sapphire'
                ? 'bg-blue-500 text-white shadow-xs'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            🔷 Sapphire
          </button>
        </div>
      </div>

      {/* Top 3 Podium Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        {/* 2nd Place */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-soft flex flex-col items-center text-center order-2 sm:order-1 relative overflow-hidden">
          <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 font-black text-sm flex items-center justify-center mb-2 border border-slate-200">
            2
          </div>
          <div className="w-16 h-16 rounded-full bg-softblue-500 text-white font-black text-2xl flex items-center justify-center shadow-md mb-2">
            M
          </div>
          <h3 className="font-black text-sm text-slate-900">Maya Lin</h3>
          <p className="text-xs text-slate-400 font-medium">1,190 XP • 12 Days 🔥</p>
          <span className="mt-3 text-[10px] font-black text-softblue-700 bg-softblue-50 px-2.5 py-1 rounded-full border border-softblue-200">
            🥈 Silver Tier
          </span>
        </div>

        {/* 1st Place */}
        <div className="bg-gradient-to-b from-amber-50/80 via-white to-white rounded-3xl p-6 border-2 border-amber-300 shadow-lg flex flex-col items-center text-center order-1 sm:order-2 relative overflow-hidden -mt-2">
          <div className="absolute top-2 right-2">
            <Sparkles className="w-5 h-5 text-amber-500 animate-pulse" />
          </div>
          <div className="w-10 h-10 rounded-full bg-amber-400 text-amber-950 font-black text-sm flex items-center justify-center mb-2 border border-amber-300 shadow-sm">
            👑 1
          </div>
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-white font-black text-3xl flex items-center justify-center shadow-lg mb-2 ring-4 ring-amber-100">
            E
          </div>
          <h3 className="font-black text-base text-slate-900">Elena Rostova</h3>
          <p className="text-xs text-slate-500 font-bold">1,420 XP • 18 Days 🔥</p>
          <span className="mt-3 text-[11px] font-black text-amber-900 bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
            🏆 Feynman Champion
          </span>
        </div>

        {/* 3rd Place */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-soft flex flex-col items-center text-center order-3 sm:order-3 relative overflow-hidden">
          <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-800 font-black text-sm flex items-center justify-center mb-2 border border-amber-200">
            3
          </div>
          <div className="w-16 h-16 rounded-full bg-lavender-500 text-white font-black text-2xl flex items-center justify-center shadow-md mb-2">
            L
          </div>
          <h3 className="font-black text-sm text-slate-900">Leo DaVinci</h3>
          <p className="text-xs text-slate-400 font-medium">980 XP • 9 Days 🔥</p>
          <span className="mt-3 text-[10px] font-black text-amber-800 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
            🥉 Bronze Tier
          </span>
        </div>
      </div>

      {/* Full Leaderboard List */}
      <div className="bg-white rounded-3xl p-6 border border-lavender-100 shadow-soft space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
          <div className="flex items-center gap-4">
            <span className="w-8 text-center">Rank</span>
            <span>Learner</span>
          </div>
          <div className="flex items-center gap-8">
            <span className="hidden sm:inline">Streak</span>
            <span>XP Points</span>
          </div>
        </div>

        <div className="divide-y divide-slate-50">
          {diamondRankings.map((u) => (
            <div
              key={u.rank}
              className={`py-3 px-3 rounded-2xl flex items-center justify-between transition ${
                u.isCurrentUser
                  ? 'bg-lavender-50/90 border border-lavender-200 shadow-xs'
                  : 'hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`w-8 text-center font-black text-sm ${
                  u.rank === 1 ? 'text-amber-500 font-black text-base' :
                  u.rank === 2 ? 'text-slate-500' :
                  u.rank === 3 ? 'text-amber-700' : 'text-slate-400'
                }`}>
                  {u.rank}
                </span>

                <div className={`w-9 h-9 rounded-full flex items-center justify-center font-black text-white text-sm shadow-xs ${
                  u.isCurrentUser ? 'bg-lavender-600 ring-2 ring-lavender-400' : 'bg-slate-400'
                }`}>
                  {u.avatar}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-black ${u.isCurrentUser ? 'text-lavender-900' : 'text-slate-900'}`}>
                      {u.name}
                    </span>
                    {u.isCurrentUser && (
                      <span className="text-[10px] font-black text-lavender-700 bg-lavender-200 px-2 py-0.5 rounded-md">
                        YOU
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-400 font-medium">{u.badge}</p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <span className="hidden sm:flex items-center gap-1 text-xs font-bold text-orange-600 bg-orange-50 px-2.5 py-1 rounded-full">
                  <Flame className="w-3.5 h-3.5 fill-orange-400" />
                  {u.streak}d
                </span>
                <span className="text-sm font-black text-slate-900 font-mono flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                  {u.xp} XP
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
