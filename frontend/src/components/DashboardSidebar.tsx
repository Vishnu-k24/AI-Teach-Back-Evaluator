import React from 'react';
import { Home, Compass, BarChart2, Flag, Award, Settings, School, CheckSquare } from 'lucide-react';
import { UserRole } from '../types';

interface DashboardSidebarProps {
  activeTab: string;
  role?: UserRole;
  onSelectTab: (tab: string) => void;
}

const STUDENT_SIDEBAR_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'explore', label: 'Explore', icon: Compass },
  { id: 'progress', label: 'Progress', icon: BarChart2 },
  { id: 'quests', label: 'Quests', icon: Flag },
  { id: 'badges', label: 'Badges', icon: Award },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const TEACHER_SIDEBAR_ITEMS = [
  { id: 'classroom', label: 'Classroom', icon: School },
  { id: 'submissions', label: 'Grading', icon: CheckSquare },
  { id: 'home', label: 'Missions', icon: Compass },
  { id: 'progress', label: 'Analytics', icon: BarChart2 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export const DashboardSidebar: React.FC<DashboardSidebarProps> = ({
  activeTab,
  role = 'student',
  onSelectTab,
}) => {
  const items = role === 'teacher' ? TEACHER_SIDEBAR_ITEMS : STUDENT_SIDEBAR_ITEMS;

  return (
    <aside className="hidden lg:flex w-[76px] bg-white border-r border-lavender-100 flex-col items-center py-5 gap-2 shadow-2xs select-none flex-shrink-0">
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;

        return (
          <button
            key={item.id}
            onClick={() => onSelectTab(item.id)}
            className={`w-14 h-14 rounded-2xl flex flex-col items-center justify-center gap-0.5 transition-all cursor-pointer ${
              isActive
                ? 'bg-lavender-600 text-white shadow-md shadow-lavender-500/30'
                : 'text-slate-400 hover:text-lavender-700 hover:bg-lavender-50'
            }`}
            title={item.label}
          >
            <Icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 2} />
            <span className={`text-[9px] font-bold tracking-tight ${isActive ? 'text-white' : ''}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </aside>
  );
};
