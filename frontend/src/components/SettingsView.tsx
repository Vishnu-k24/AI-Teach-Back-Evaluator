import React, { useState } from 'react';
import { Settings, User, Sliders, Volume2, Save, Trash2, CheckCircle2 } from 'lucide-react';
import { UserProfile } from '../types';

interface SettingsViewProps {
  user: UserProfile | null;
  onUpdateUser: (updated: UserProfile) => void;
  onResetProgress: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  user,
  onUpdateUser,
  onResetProgress,
}) => {
  const [name, setName] = useState(user?.name || 'Alex Rivera');
  const [email, setEmail] = useState(user?.email || 'alex@teachback.edu');
  const [role, setRole] = useState<'student' | 'teacher'>(user?.role || 'student');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [aiFeedbackDetail, setAiFeedbackDetail] = useState<'concise' | 'balanced' | 'deep'>('balanced');
  const [dailyGoal, setDailyGoal] = useState('100');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      name: name.trim() || 'Learner',
      email: email.trim() || 'student@teachback.edu',
      role,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="w-full space-y-6 animate-pop-in pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <span>Settings & Preferences</span>
            <Settings className="w-6 h-6 text-lavender-600" />
          </h1>
          <p className="text-sm text-slate-500 font-medium mt-1">
            Customize your learning profile, AI feedback preferences, and mission goals.
          </p>
        </div>

        {savedSuccess && (
          <div className="flex items-center gap-2 text-xs font-black text-emerald-800 bg-emerald-100 border border-emerald-300 px-3.5 py-1.5 rounded-xl animate-pop-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Settings Saved!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Profile Card */}
        <div className="bg-white rounded-3xl p-6 border border-lavender-100 shadow-soft space-y-5">
          <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
            <User className="w-4 h-4 text-lavender-600" />
            <span>User Profile</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Display Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-lavender-500 focus:outline-none"
                placeholder="Your Name"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-lavender-500 focus:outline-none"
                placeholder="name@teachback.edu"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Learning Role</label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setRole('student')}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-black transition cursor-pointer ${
                  role === 'student'
                    ? 'bg-lavender-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                🎓 Student
              </button>
              <button
                type="button"
                onClick={() => setRole('teacher')}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-black transition cursor-pointer ${
                  role === 'teacher'
                    ? 'bg-lavender-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                🏫 Educator / Teacher
              </button>
            </div>
          </div>
        </div>

        {/* AI & Mission Experience */}
        <div className="bg-white rounded-3xl p-6 border border-lavender-100 shadow-soft space-y-5">
          <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
            <Sliders className="w-4 h-4 text-softblue-500" />
            <span>AI Feedback & Experience</span>
          </h2>

          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold text-slate-800">AI Evaluation Feedback Depth</p>
                <p className="text-xs text-slate-400">Controls how detailed the AI rubric review is</p>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
                {(['concise', 'balanced', 'deep'] as const).map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setAiFeedbackDetail(level)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition cursor-pointer ${
                      aiFeedbackDetail === level
                        ? 'bg-white text-slate-900 shadow-xs font-black'
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <div>
                <p className="text-xs font-bold text-slate-800">Daily Target XP Goal</p>
                <p className="text-xs text-slate-400">Recommended: 100 XP (~1-2 concepts/day)</p>
              </div>
              <select
                value={dailyGoal}
                onChange={(e) => setDailyGoal(e.target.value)}
                className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 bg-white"
              >
                <option value="50">50 XP (Casual)</option>
                <option value="100">100 XP (Regular)</option>
                <option value="200">200 XP (Intense)</option>
              </select>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-slate-500" />
                <div>
                  <p className="text-xs font-bold text-slate-800">Sound Effects & Celebrations</p>
                  <p className="text-xs text-slate-400">Play chime on correct checks and XP awards</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={soundEnabled}
                onChange={(e) => setSoundEnabled(e.target.checked)}
                className="w-4 h-4 text-lavender-600 rounded cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Danger Zone: Reset Data */}
        <div className="bg-white rounded-3xl p-6 border border-red-100 shadow-soft space-y-4">
          <h2 className="text-base font-black text-red-600 flex items-center gap-2">
            <Trash2 className="w-4 h-4" />
            <span>Reset Learning Progress</span>
          </h2>
          <p className="text-xs text-slate-500 font-medium leading-relaxed">
            Resetting clears your locally stored XP points, completed quest data, and restores defaults.
          </p>

          <button
            type="button"
            onClick={() => {
              if (window.confirm('Are you sure you want to reset all XP and mission history?')) {
                onResetProgress();
              }
            }}
            className="px-4 py-2.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Reset XP and Data</span>
          </button>
        </div>

        {/* Submit */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-3 rounded-2xl bg-lavender-600 hover:bg-lavender-700 text-white text-xs font-black flex items-center gap-2 shadow-md shadow-lavender-500/25 transition cursor-pointer active:scale-95"
          >
            <Save className="w-4 h-4" />
            <span>Save Preferences</span>
          </button>
        </div>
      </form>
    </div>
  );
};
