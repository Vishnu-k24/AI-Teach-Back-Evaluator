import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, CheckCircle2, AlertCircle, Sparkles, BookOpen, Layers, Award, Lock } from 'lucide-react';
import { ConceptItem } from '../types';

interface Stage2BreakdownProps {
  topic: string;
  concepts: ConceptItem[];
  onNext: () => void;
  onPrev: () => void;
  onAwardXP: (amount: number) => void;
}

export const Stage2Breakdown: React.FC<Stage2BreakdownProps> = ({
  topic,
  concepts,
  onNext,
  onPrev,
  onAwardXP,
}) => {
  const [selectedAnswers, setSelectedAnswers] = useState<{ [conceptIdx: number]: number }>({});
  const [awardedQuizzes, setAwardedQuizzes] = useState<{ [conceptIdx: number]: boolean }>({});

  const handleSelectOption = (conceptIdx: number, optionIdx: number, correctIdx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [conceptIdx]: optionIdx }));

    if (optionIdx === correctIdx && !awardedQuizzes[conceptIdx]) {
      setAwardedQuizzes((prev) => ({ ...prev, [conceptIdx]: true }));
      onAwardXP(15);
    }
  };

  // Enforce answering all concept quick checks before unlocking next stage
  const conceptsWithChecks = concepts.filter((c) => Boolean(c.quick_check));
  const answeredCount = conceptsWithChecks.filter((_, idx) => selectedAnswers[idx] !== undefined).length;
  const allQuickChecksAnswered = conceptsWithChecks.length === 0 || answeredCount === conceptsWithChecks.length;

  return (
    <div className="w-full max-w-3xl mx-auto animate-pop-in space-y-6 pb-12">
      {/* Header Banner */}
      <div className="flex items-center justify-between">
        <button
          onClick={onPrev}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-2xs transition cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Big Picture</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xs font-black uppercase tracking-wider text-lavender-800 bg-lavender-100 border border-lavender-200 px-3 py-1 rounded-full">
            Stage 2 of 5 • Explore
          </span>
          <div className="flex items-center gap-1 text-xs font-bold text-amber-900 bg-softyellow-100 border border-softyellow-300 px-2.5 py-1 rounded-full shadow-2xs">
            <Award className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
            <span>+15 XP per check</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-3xl p-6 sm:p-9 shadow-soft border border-lavender-100 space-y-8">
        <div>
          <div className="flex items-center gap-2 text-lavender-600 mb-1.5 font-bold text-xs uppercase tracking-wider">
            <Layers className="w-4 h-4 text-lavender-500" />
            <span>Bite-Sized Building Blocks</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Explore {topic} Piece-by-Piece
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-1.5 leading-relaxed font-normal">
            Understand each fundamental piece and complete all quick checks ({answeredCount}/{conceptsWithChecks.length} answered) to advance.
          </p>
        </div>

        {/* Concepts List */}
        <div className="space-y-6">
          {concepts.map((concept, cIdx) => {
            const hasAnswered = selectedAnswers[cIdx] !== undefined;
            const userAnswer = selectedAnswers[cIdx];
            const isCorrect = userAnswer === concept.quick_check?.correct_answer;

            return (
              <div
                key={cIdx}
                className="rounded-2xl border-2 border-slate-100 p-5 sm:p-6 bg-slate-50/50 hover:bg-white hover:border-lavender-200 hover:shadow-xs transition-all space-y-4"
              >
                {/* Concept Header */}
                <div className="flex items-start gap-3">
                  <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-lavender-500 to-lavender-600 text-white font-black text-xs flex items-center justify-center flex-shrink-0 shadow-xs mt-0.5">
                    {cIdx + 1}
                  </span>
                  <div className="space-y-1 flex-1">
                    <h3 className="text-lg sm:text-xl font-black text-slate-900">
                      {concept.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
                      {concept.simple_explanation}
                    </p>
                  </div>
                </div>

                {/* Example */}
                {concept.example && (
                  <div className="pl-11 text-xs sm:text-sm text-slate-700 bg-white p-3.5 rounded-xl border border-slate-200 flex items-start gap-2">
                    <BookOpen className="w-4 h-4 text-softblue-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-slate-800">Example: </span>
                      <span className="text-slate-600 font-normal">{concept.example}</span>
                    </div>
                  </div>
                )}

                {/* Inline Quick Check */}
                {concept.quick_check && (
                  <div className="mt-4 pt-4 border-t border-slate-200/80 pl-2 sm:pl-11 space-y-3">
                    <div className="flex items-center gap-1.5 text-xs font-black text-lavender-800 uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5 text-lavender-600" />
                      <span>Quick Check (Answer to Unlock Next Stage)</span>
                    </div>
                    <p className="text-sm font-bold text-slate-900">
                      {concept.quick_check.question}
                    </p>

                    {/* Option Choices */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                      {concept.quick_check.options.map((opt, optIdx) => {
                        const isOptionSelected = userAnswer === optIdx;
                        const isThisCorrect = optIdx === concept.quick_check.correct_answer;

                        let btnStyle =
                          'bg-white border-slate-200 hover:border-lavender-400 text-slate-800 font-medium';
                        if (hasAnswered) {
                          if (isThisCorrect) {
                            btnStyle =
                              'bg-softgreen-50 border-softgreen-500 text-softgreen-950 font-black shadow-xs';
                          } else if (isOptionSelected) {
                            btnStyle =
                              'bg-softcoral-50 border-softcoral-500 text-softcoral-950 font-bold';
                          } else {
                            btnStyle = 'bg-white border-slate-200 text-slate-400 opacity-50';
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            onClick={() =>
                              handleSelectOption(cIdx, optIdx, concept.quick_check.correct_answer)
                            }
                            disabled={hasAnswered && isCorrect}
                            className={`text-left p-3.5 rounded-xl border-2 text-xs sm:text-sm transition-all focus:outline-none focus:ring-2 focus:ring-lavender-400 cursor-pointer ${btnStyle}`}
                          >
                            <span className="font-mono font-bold mr-1.5 opacity-70">
                              {String.fromCharCode(65 + optIdx)}.
                            </span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Feedback Alert */}
                    {hasAnswered && (
                      <div
                        className={`p-3.5 rounded-xl text-xs sm:text-sm flex items-start gap-2.5 leading-relaxed animate-pop-in ${
                          isCorrect
                            ? 'bg-softgreen-50 text-softgreen-900 border border-softgreen-300'
                            : 'bg-softcoral-50 text-softcoral-900 border border-softcoral-300'
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-softgreen-600 flex-shrink-0 mt-0.5" />
                            <div>
                              <span className="font-black">🎉 Correct! (+15 XP) </span>
                              <span>{concept.quick_check.explanation}</span>
                            </div>
                          </>
                        ) : (
                          <>
                            <AlertCircle className="w-4 h-4 text-softcoral-600 flex-shrink-0 mt-0.5" />
                            <div>
                              <span className="font-black">Almost! </span>
                              <span>{concept.quick_check.explanation} Click the correct option to lock in your understanding.</span>
                            </div>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* PROMINENT NEXT ACTION FOOTER CARD */}
      <div className={`rounded-3xl p-5 sm:p-6 transition-all border-2 flex flex-col sm:flex-row items-center justify-between gap-4 ${
        allQuickChecksAnswered
          ? 'bg-white shadow-soft-lg border-lavender-300'
          : 'bg-slate-50 border-slate-200'
      }`}>
        <div className="text-center sm:text-left">
          <span className="text-xs font-bold uppercase tracking-wider text-lavender-600 block">
            {allQuickChecksAnswered ? 'All Concepts Checked!' : `Answer All Quick Checks (${answeredCount}/${conceptsWithChecks.length})`}
          </span>
          <p className="text-sm font-extrabold text-slate-900">
            {allQuickChecksAnswered
              ? 'See the concept unfold step-by-step in an interactive scenario'
              : 'Complete the quick check questions above to unlock the next stage'}
          </p>
        </div>

        <button
          onClick={onNext}
          disabled={!allQuickChecksAnswered}
          className={`w-full sm:w-auto px-8 py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-3 transition-all ${
            allQuickChecksAnswered
              ? 'text-white bg-gradient-to-r from-lavender-600 to-softblue-500 hover:from-lavender-700 hover:to-softblue-600 shadow-md shadow-lavender-500/30 cursor-pointer active:scale-95'
              : 'text-slate-400 bg-slate-200 cursor-not-allowed'
          }`}
        >
          {!allQuickChecksAnswered && <Lock className="w-4 h-4" />}
          <span>
            {allQuickChecksAnswered ? 'Next: Step-by-Step Example (+10 XP)' : `Answer All Checks (${answeredCount}/${conceptsWithChecks.length})`}
          </span>
          {allQuickChecksAnswered && <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />}
        </button>
      </div>
    </div>
  );
};
