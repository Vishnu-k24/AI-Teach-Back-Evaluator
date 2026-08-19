import React from 'react';
import { Loader2, Sparkles, Award } from 'lucide-react';

interface LoadingOverlayProps {
  message: string;
}

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ message }) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl border border-lavender-100 text-center flex flex-col items-center animate-pop-in">
        <div className="relative mb-5">
          <div className="w-16 h-16 rounded-2xl bg-lavender-50 border border-lavender-200 flex items-center justify-center text-lavender-600 shadow-inner">
            <Loader2 className="w-8 h-8 animate-spin" />
          </div>
          <span className="absolute -top-1 -right-1 bg-amber-400 text-slate-900 p-1.5 rounded-full shadow-xs animate-bounce">
            <Sparkles className="w-3.5 h-3.5" />
          </span>
        </div>
        <h3 className="text-base font-bold text-slate-900 mb-1.5">{message}</h3>
        <p className="text-xs text-slate-500 font-medium leading-relaxed">
          Designing your interactive learning mission with tailored challenges and rubrics...
        </p>

        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-bold text-amber-700 bg-softyellow-50 px-3 py-1 rounded-full border border-softyellow-200">
          <Award className="w-3 h-3 text-amber-500 fill-amber-400" />
          <span>Earn XP as you progress</span>
        </div>
      </div>
    </div>
  );
};
