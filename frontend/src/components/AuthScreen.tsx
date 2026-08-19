import React, { useState } from 'react';
import { AnimatedLogo } from './AnimatedLogo';
import { UserProfile, UserRole } from '../types';
import { api } from '../services/api';
import {
  ArrowRight,
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  GraduationCap,
  School,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Award,
  Zap,
} from 'lucide-react';

interface AuthScreenProps {
  onLogin: (user: UserProfile) => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin }) => {
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [role, setRole] = useState<UserRole>('student');
  const [name, setName] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreedTerms, setAgreedTerms] = useState(true);

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Helper to ensure institutional @teachback.edu format if only username is entered
  const formatEmail = (input: string): string => {
    const trimmed = input.trim().toLowerCase();
    if (!trimmed) return '';
    if (trimmed.includes('@')) return trimmed;
    return `${trimmed}@teachback.edu`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    const email = formatEmail(emailInput);
    if (!email) {
      setErrorMessage('Please enter your email or username.');
      return;
    }
    if (!password) {
      setErrorMessage('Please enter your password.');
      return;
    }

    setIsLoading(true);

    try {
      if (authMode === 'signin') {
        const res = await api.login(email, password);
        setSuccessMessage(`Welcome back, ${res.user.name}! Logging you in...`);
        setTimeout(() => {
          onLogin(res.user);
        }, 350);
      } else {
        if (!name.trim()) {
          throw new Error('Please enter your full name.');
        }
        if (password.length < 6) {
          throw new Error('Password must be at least 6 characters.');
        }
        const res = await api.signup(name.trim(), email, password, role);
        setSuccessMessage(`Account created successfully for ${res.user.name}! Logging you in...`);
        setTimeout(() => {
          onLogin(res.user);
        }, 350);
      }
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : 'Authentication failed. Please verify your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-lavender-50 via-white to-softblue-50 flex flex-col selection:bg-lavender-200">
      {/* Top Header */}
      <div className="w-full px-6 sm:px-12 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <AnimatedLogo size="sm" />
          <span className="font-black text-xl text-slate-900 tracking-tight">TeachBack</span>
        </div>
        <div className="text-xs text-slate-500 font-bold bg-white/80 border border-lavender-200 px-3.5 py-1.5 rounded-full shadow-2xs">
          Institutional Learning Portal
        </div>
      </div>

      {/* Main Container */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 py-8">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* LEFT: Engaging Value Proposition & Visual Hero */}
          <div className="lg:col-span-5 flex flex-col space-y-6 text-center lg:text-left">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lavender-100/80 text-lavender-800 font-black text-[11px] uppercase tracking-wider mx-auto lg:mx-0">
                <Sparkles className="w-3.5 h-3.5" />
                <span>The Feynman Technique Platform</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                Master any topic by teaching it. 💡
              </h1>
              <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
                Break down complex concepts, test your understanding through interactive challenges, and teach back in your own words.
              </p>
            </div>

            {/* Feature Highlights */}
            <div className="space-y-3 pt-2 text-left">
              <div className="p-3.5 rounded-2xl bg-white/90 border border-lavender-100 shadow-soft flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-lavender-100 text-lavender-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-900">4-Stage Guided Mastery</h4>
                  <p className="text-[11px] text-slate-500 font-medium leading-snug">
                    Big Picture, Step-by-Step Breakdown, Scenario Visualizer & Mini-Challenges.
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/90 border border-lavender-100 shadow-soft flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-900">Gamified XP & Global Leagues</h4>
                  <p className="text-[11px] text-slate-500 font-medium leading-snug">
                    Earn XP for accurate explanations, maintain daily study streaks, and unlock achievements.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Login / Signup Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl shadow-soft-xl border border-lavender-100 p-6 sm:p-9 space-y-6">

              {/* Header Switcher */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    {authMode === 'signin' ? 'Sign In to TeachBack' : 'Create Student / Teacher Account'}
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    {authMode === 'signin'
                      ? 'Enter your institutional username or email to continue'
                      : 'Join TeachBack and start your learning journey'}
                  </p>
                </div>

                <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-bold flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('signin');
                      setErrorMessage(null);
                      setSuccessMessage(null);
                    }}
                    className={`px-3.5 py-1.5 rounded-lg transition cursor-pointer ${
                      authMode === 'signin' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'
                    }`}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('signup');
                      setErrorMessage(null);
                      setSuccessMessage(null);
                    }}
                    className={`px-3.5 py-1.5 rounded-lg transition cursor-pointer ${
                      authMode === 'signup' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'
                    }`}
                  >
                    Register
                  </button>
                </div>
              </div>

              {/* Role Selection */}
              <div className="grid grid-cols-2 gap-2 bg-slate-50 p-1.5 rounded-2xl border border-slate-100">
                <button
                  type="button"
                  onClick={() => setRole('student')}
                  className={`py-2.5 rounded-xl text-xs font-black flex items-center justify-center gap-2 transition cursor-pointer ${
                    role === 'student'
                      ? 'bg-lavender-600 text-white shadow-sm'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>Student</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRole('teacher')}
                  className={`py-2.5 rounded-xl text-xs font-black flex items-center justify-center gap-2 transition cursor-pointer ${
                    role === 'teacher'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <School className="w-4 h-4" />
                  <span>Educator / Teacher</span>
                </button>
              </div>

              {/* Alerts */}
              {errorMessage && (
                <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2.5 animate-pop-in">
                  <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                  <span className="font-medium">{errorMessage}</span>
                </div>
              )}

              {successMessage && (
                <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-700 flex items-center gap-2.5 animate-pop-in">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span className="font-bold">{successMessage}</span>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Full Name for Signup */}
                {authMode === 'signup' && (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Full Name</label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. John Doe"
                        required
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-lavender-500 focus:border-lavender-500"
                      />
                    </div>
                  </div>
                )}

                {/* Email / Username */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-bold text-slate-700">
                      {authMode === 'signin' ? 'Email or Username' : 'Institutional Email / Username'}
                    </label>
                    <span className="text-[11px] text-lavender-700 font-bold bg-lavender-50 px-2 py-0.5 rounded-md border border-lavender-200">
                      @teachback.edu
                    </span>
                  </div>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                    <input
                      type="text"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder={authMode === 'signin' ? 'username or username@teachback.edu' : 'username or full email'}
                      required
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-lavender-500 focus:border-lavender-500"
                    />
                  </div>
                  {authMode === 'signup' && (
                    <p className="text-[11px] text-slate-400 font-medium mt-1">
                      Tip: Entering just your username will automatically register as <code className="text-slate-600 font-semibold">{emailInput ? formatEmail(emailInput) : 'yourname@teachback.edu'}</code>
                    </p>
                  )}
                </div>

                {/* Password */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={authMode === 'signin' ? 'Enter your password' : 'Create a secure password (min 6 chars)'}
                      required
                      className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-lavender-500 focus:border-lavender-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Terms Agreement for Signup */}
                {authMode === 'signup' && (
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="checkbox"
                      id="terms-checkbox"
                      checked={agreedTerms}
                      onChange={(e) => setAgreedTerms(e.target.checked)}
                      className="rounded text-lavender-600 focus:ring-lavender-500 cursor-pointer"
                    />
                    <label htmlFor="terms-checkbox" className="text-xs text-slate-600">
                      I agree to the Academic Integrity and Learning Honor Code
                    </label>
                  </div>
                )}

                {/* Submit Action */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 rounded-2xl font-black text-white text-xs shadow-md shadow-lavender-500/20 flex items-center justify-center gap-2 transition active:scale-[0.99] cursor-pointer disabled:opacity-50 mt-2"
                  style={{
                    background: role === 'teacher'
                      ? 'linear-gradient(135deg, #4F46E5 0%, #3730A3 100%)'
                      : 'linear-gradient(135deg, #7C3AED 0%, #6366F1 100%)',
                  }}
                >
                  <span>
                    {isLoading
                      ? (authMode === 'signin' ? 'Signing In...' : 'Creating Account...')
                      : (authMode === 'signin' ? 'Sign In →' : 'Create Account →')}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
