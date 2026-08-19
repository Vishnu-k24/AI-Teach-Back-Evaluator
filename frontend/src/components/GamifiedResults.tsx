import React from 'react';
import {
  Trophy,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Target,
  Sparkles,
  Award,
  BookOpen,
} from 'lucide-react';
import { EvaluationResult, LearningMission } from '../types';

interface GamifiedResultsProps {
  mission: LearningMission;
  result: EvaluationResult;
  onTryAgain: () => void;
  onNewTopic: () => void;
}

export const GamifiedResults: React.FC<GamifiedResultsProps> = ({
  mission,
  result,
  onTryAgain,
  onNewTopic,
}) => {
  const { overall_score, mastery_level, scores, strengths, missing_concepts, next_focus, encouragement, xp_earned } = result;

  const getMasteryBadge = (level: string) => {
    switch (level) {
      case 'Concept Master':
        return {
          icon: '🏆',
          title: 'Concept Master',
          color: 'bg-emerald-100 text-emerald-900 border-emerald-300',
        };
      case 'Strong Understanding':
        return {
          icon: '⭐',
          title: 'Strong Understanding',
          color: 'bg-lavender-100 text-lavender-900 border-lavender-300',
        };
      case 'Getting There':
        return {
          icon: '📚',
          title: 'Getting There',
          color: 'bg-softyellow-100 text-amber-900 border-softyellow-300',
        };
      default:
        return {
          icon: '🌱',
          title: 'Keep Exploring',
          color: 'bg-slate-100 text-slate-800 border-slate-300',
        };
    }
  };

  const badge = getMasteryBadge(mastery_level);

  const rubricDimensions = [
    {
      label: 'Concept Accuracy',
      score: scores.concept_accuracy,
      max: 40,
      description: 'Correctness of core rules and mechanics',
      color: 'bg-lavender-500',
    },
    {
      label: 'Completeness',
      score: scores.completeness,
      max: 30,
      description: 'Coverage of essential concepts',
      color: 'bg-softblue-500',
    },
    {
      label: 'Clarity',
      score: scores.clarity,
      max: 20,
      description: 'Beginner-friendly structure and tone',
      color: 'bg-softgreen-500',
    },
    {
      label: 'Application / Example',
      score: scores.application,
      max: 10,
      description: 'Concrete real-world analogy or example',
      color: 'bg-softyellow-500',
    },
  ];

  return (
    <div className="w-full max-w-3xl mx-auto animate-pop-in space-y-6 pb-12">
      {/* Header Bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xs font-black uppercase tracking-wider text-lavender-800 bg-lavender-100 border border-lavender-200 px-3 py-1 rounded-full">
            Stage 6 of 5 • Mastery Report
          </span>
          <span className="text-xs text-slate-500 font-medium hidden sm:inline">
            Topic: <span className="font-bold text-slate-800">{mission.topic}</span>
          </span>
        </div>

        <button
          onClick={onNewTopic}
          className="text-xs font-bold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-2xs transition"
        >
          New Topic
        </button>
      </div>

      {/* Main Results Container */}
      <div className="bg-white rounded-3xl p-6 sm:p-9 shadow-soft border border-lavender-100 space-y-8">
        {/* Celebration Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 text-lavender-600 mb-1.5 font-bold text-xs uppercase tracking-wider">
              <Trophy className="w-4 h-4 text-lavender-500" />
              <span>Teach-Back Evaluated</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Your Understanding
            </h2>
            <p className="text-sm text-slate-600 mt-1 font-medium">
              Evaluated against beginner-friendly teach-back criteria
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-center">
            {/* Score Pill */}
            <div className="flex flex-col items-center justify-center px-6 py-3 rounded-2xl bg-lavender-50 border-2 border-lavender-200 text-lavender-900 shadow-2xs">
              <span className="text-3xl sm:text-4xl font-black">{overall_score}%</span>
              <span className="text-[10px] font-black uppercase tracking-wider text-lavender-700">Mastery</span>
            </div>

            {/* XP Awarded Pill */}
            <div className="flex flex-col items-center justify-center px-5 py-3 rounded-2xl bg-softyellow-100 border-2 border-softyellow-300 text-amber-900 shadow-2xs">
              <div className="flex items-center gap-1 font-black text-xl">
                <Award className="w-5 h-5 text-amber-600 fill-amber-400" />
                <span>+{xp_earned}</span>
              </div>
              <span className="text-[10px] font-black uppercase tracking-wider text-amber-800">XP Earned</span>
            </div>
          </div>
        </div>

        {/* Mastery Tier Banner */}
        <div className={`p-4 sm:p-5 rounded-2xl border-2 ${badge.color} flex items-center justify-between gap-3 shadow-xs`}>
          <div className="flex items-center gap-3.5">
            <span className="text-3xl sm:text-4xl">{badge.icon}</span>
            <div>
              <span className="text-xs font-black uppercase tracking-wider opacity-80 block">Mastery Achievement</span>
              <h3 className="text-lg sm:text-xl font-black">{badge.title}</h3>
            </div>
          </div>
          <span className="text-xs font-bold opacity-90 hidden sm:inline">
            Keep practicing to reach Concept Master!
          </span>
        </div>

        {/* AI Mentor Encouragement */}
        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3.5">
          <Sparkles className="w-5 h-5 text-lavender-600 flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="text-xs font-black uppercase tracking-wider text-slate-700 block">
              AI Mentor Feedback
            </span>
            <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-semibold">
              {encouragement}
            </p>
          </div>
        </div>

        {/* Rubric Breakdown */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm font-black text-slate-800">
            <Target className="w-4 h-4 text-lavender-600" />
            <span>Rubric Breakdown</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {rubricDimensions.map((dim) => {
              const percentage = Math.round((dim.score / dim.max) * 100);
              return (
                <div key={dim.label} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-bold text-slate-800 text-xs sm:text-sm">{dim.label}</span>
                    <span className="font-mono font-black text-slate-900 text-xs sm:text-sm">
                      {dim.score} <span className="text-slate-400 font-normal">/ {dim.max}</span>
                    </span>
                  </div>

                  <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${dim.color} rounded-full transition-all duration-500`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                  <p className="text-[11px] text-slate-500 leading-tight font-medium">
                    {dim.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Strengths and Items to Strengthen */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
          {/* Strengths */}
          <div className="rounded-2xl border-2 border-softgreen-200 bg-softgreen-50/50 p-5 space-y-3">
            <div className="flex items-center gap-2 text-softgreen-900 font-black text-sm">
              <CheckCircle2 className="w-4 h-4 text-softgreen-600 flex-shrink-0" />
              <span>⭐ What you understood</span>
            </div>
            <ul className="space-y-2">
              {strengths.map((item, idx) => (
                <li key={idx} className="text-xs sm:text-sm text-slate-800 flex items-start gap-2 leading-relaxed font-medium">
                  <span className="text-softgreen-600 font-black mt-0.5">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Missing Concepts */}
          <div className="rounded-2xl border-2 border-softcoral-200 bg-softcoral-50/50 p-5 space-y-3">
            <div className="flex items-center gap-2 text-softcoral-900 font-black text-sm">
              <AlertTriangle className="w-4 h-4 text-softcoral-600 flex-shrink-0" />
              <span>🔍 What needs more attention</span>
            </div>
            <ul className="space-y-2">
              {missing_concepts.length > 0 ? (
                missing_concepts.map((item, idx) => (
                  <li key={idx} className="text-xs sm:text-sm text-slate-800 flex items-start gap-2 leading-relaxed font-medium">
                    <span className="text-softcoral-500 font-black mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))
              ) : (
                <li className="text-xs sm:text-sm text-slate-700 italic font-medium">
                  Outstanding! You addressed all core concepts from the mission.
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Next Mission */}
        {next_focus.length > 0 && (
          <div className="rounded-2xl border-2 border-softblue-200 bg-softblue-50/50 p-5 space-y-3">
            <div className="flex items-center gap-2 text-softblue-900 font-black text-sm">
              <TrendingUp className="w-4 h-4 text-softblue-600 flex-shrink-0" />
              <span>🎯 Your next mission</span>
            </div>
            <div className="space-y-2">
              {next_focus.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-softblue-200 text-xs sm:text-sm text-slate-800 shadow-2xs font-bold"
                >
                  <span className="w-5 h-5 rounded-lg bg-softblue-100 text-softblue-700 font-black text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* PROMINENT ACTION FOOTER */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-soft-lg border-2 border-lavender-300 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <span className="text-xs font-bold uppercase tracking-wider text-lavender-600 block">
            Want to strengthen your mastery?
          </span>
          <p className="text-sm font-extrabold text-slate-900">
            Refine your explanation with the feedback to earn bonus XP
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          <button
            onClick={onTryAgain}
            className="w-full sm:w-auto px-7 py-4 rounded-2xl font-black text-white bg-gradient-to-r from-lavender-600 to-softblue-500 hover:from-lavender-700 hover:to-softblue-600 active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-lavender-300 transition-all shadow-md shadow-lavender-500/30 flex items-center justify-center gap-2.5 text-base group cursor-pointer"
          >
            <RotateCcw className="w-5 h-5 group-hover:-rotate-45 transition-transform" />
            <span>Give It Another Shot</span>
          </button>

          <button
            onClick={onNewTopic}
            className="w-full sm:w-auto px-5 py-4 rounded-2xl font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 active:bg-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-400 transition flex items-center justify-center gap-2 text-sm cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span>Explore Another Topic</span>
          </button>
        </div>
      </div>
    </div>
  );
};
