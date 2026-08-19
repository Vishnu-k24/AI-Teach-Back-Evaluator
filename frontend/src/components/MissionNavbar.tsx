import React, { useState, useEffect } from 'react';
import { AnimatedLogo } from './AnimatedLogo';
import { Award, Flame, Compass, Trophy, BarChart3, LogOut, School, CheckSquare } from 'lucide-react';
import { LearningStage, UserProfile } from '../types';
import { api } from '../services/api';

interface MissionNavbarProps {
  currentStage: LearningStage;
  xp: number;
  user: UserProfile | null;
  activeTab?: string;
  onSelectTab?: (tab: string) => void;
  onReset: () => void;
  onLogout: () => void;
}

const MISSION_STAGES: { id: LearningStage; label: string }[] = [
  { id: 'big_picture', label: 'Understand' },
  { id: 'breakdown', label: 'Step-by-Step' },
  { id: 'example', label: 'Challenge' },
  { id: 'challenges', label: 'Teach' },
  { id: 'teach', label: 'Master' },
];

const STUDENT_NAV_TABS = [
  { id: 'home', label: 'Missions', icon: Compass },
  { id: 'progress', label: 'My Progress', icon: BarChart3 },
  { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
  { id: 'badges', label: 'Achievements', icon: Award },
];

const TEACHER_NAV_TABS = [
  { id: 'classroom', label: 'Classroom Hub', icon: School },
  { id: 'submissions', label: 'Review Submissions', icon: CheckSquare },
  { id: 'home', label: 'Explore Missions', icon: Compass },
  { id: 'progress', label: 'Class Analytics', icon: BarChart3 },
];

export const MissionNavbar: React.FC<MissionNavbarProps> = ({
  currentStage,
  xp,
  user,
  activeTab = 'home',
  onSelectTab,
  onReset,
  onLogout,
}) => {
  const isMissionActive = currentStage !== 'landing';
  const currentIdx = MISSION_STAGES.findIndex((s) => s.id === currentStage);
  const isTeacher = user?.role === 'teacher';
  const navTabs = isTeacher ? TEACHER_NAV_TABS : STUDENT_NAV_TABS;

  const [studentCount, setStudentCount] = useState(6);

  useEffect(() => {
    if (isTeacher) {
      api.getAuthorizedUsers()
        .then((res) => {
          const count = (res.users || []).filter((u) => u.role === 'student').length;
          if (count > 0) setStudentCount(count);
        })
        .catch(() => {});
    }
  }, [isTeacher]);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-lavender-100 shadow-xs">
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">

        {/* Left: Logo + Brand + Role Badge */}
        <div className="flex items-center gap-3">
          <button
            onClick={onReset}
            className="flex items-center gap-2 text-left focus:outline-none flex-shrink-0 cursor-pointer"
          >
            <AnimatedLogo size="sm" />
            <span className="font-black text-lg tracking-tight text-slate-900 hidden sm:inline">
              TeachBack
            </span>
          </button>

          {isTeacher && (
            <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-purple-800 bg-purple-100 border border-purple-200 px-2 py-0.5 rounded-md">
              <School className="w-3 h-3" />
              Educator Portal
            </span>
          )}
        </div>

        {/* Center: Nav Tabs or Mission Stepper */}
        {!isMissionActive ? (
          /* Dashboard Nav Tabs */
          <nav className="hidden md:flex items-center gap-1">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => onSelectTab?.(tab.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                    isActive
                      ? 'bg-lavender-100 text-lavender-900 font-black shadow-2xs'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        ) : (
          /* Mission Stage Stepper */
          <nav className="hidden lg:flex items-center gap-1" aria-label="Mission Stepper">
            {MISSION_STAGES.map((s, idx) => {
              const isCompleted = currentIdx > idx;
              const isCurrent = currentIdx === idx;

              return (
                <React.Fragment key={s.id}>
                  {idx > 0 && (
                    <div className={`w-6 h-0.5 rounded-full ${isCompleted ? 'bg-lavender-400' : 'bg-slate-200'}`} />
                  )}
                  <div
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs transition-all ${
                      isCurrent
                        ? 'bg-lavender-600 text-white font-black shadow-sm'
                        : isCompleted
                        ? 'bg-lavender-100 text-lavender-800 font-bold'
                        : 'text-slate-400 font-semibold'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full text-[10px] flex items-center justify-center font-black ${
                        isCurrent
                          ? 'bg-white text-lavender-700'
                          : isCompleted
                          ? 'bg-lavender-500 text-white'
                          : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span>{s.label}</span>
                  </div>
                </React.Fragment>
              );
            })}
          </nav>
        )}

        {/* Right: Stats + Avatar + Sign Out */}
        <div className="flex items-center gap-2">
          {/* XP Badge (Students) or Teacher Class Indicator */}
          {!isTeacher ? (
            <div className="flex items-center gap-1.5 bg-lavender-100 border border-lavender-200 px-3 py-1.5 rounded-full text-xs font-bold text-lavender-900">
              <Award className="w-3.5 h-3.5 text-lavender-600" />
              <span>{xp} XP</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 bg-purple-50 border border-purple-200 px-3 py-1.5 rounded-full text-xs font-bold text-purple-900">
              <School className="w-3.5 h-3.5 text-purple-600" />
              <span>{studentCount} Enrolled Students</span>
            </div>
          )}

          {/* Streak Badge for Students */}
          {!isTeacher && (
            <div className="hidden sm:flex items-center gap-1.5 bg-orange-50 border border-orange-200 px-3 py-1.5 rounded-full text-xs font-bold text-orange-800">
              <Flame className="w-3.5 h-3.5 text-orange-500 fill-orange-400" />
              <span>5 Day Streak</span>
            </div>
          )}

          {/* Avatar Circle */}
          {user && (
            <div
              className={`w-8 h-8 rounded-full text-white text-xs font-black flex items-center justify-center shadow-sm ${
                isTeacher ? 'bg-indigo-700 ring-2 ring-indigo-300' : 'bg-lavender-600'
              }`}
              title={`${user.name} (${user.role})`}
            >
              {user.name.charAt(0).toUpperCase()}
            </div>
          )}

          {/* Sign Out Button (Symbol in top right) */}
          <button
            onClick={onLogout}
            title="Sign Out"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-red-50 hover:border-red-200 hover:text-red-600 text-slate-600 text-xs font-bold transition shadow-2xs cursor-pointer ml-1"
          >
            <LogOut className="w-4 h-4 text-slate-500 group-hover:text-red-500" />
            <span className="hidden md:inline">Sign Out</span>
          </button>
        </div>
      </div>
    </header>
  );
};
