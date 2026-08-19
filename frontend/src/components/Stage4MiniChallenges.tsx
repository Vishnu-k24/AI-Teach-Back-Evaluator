import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, CheckCircle2, AlertCircle, Zap, Award, Lock } from 'lucide-react';
import { MiniChallenge } from '../types';

interface Stage4MiniChallengesProps {
  topic: string;
  challenges: MiniChallenge[];
  onNext: (challengeScore: { total: number; correct: number }) => void;
  onPrev: () => void;
  onAwardXP: (amount: number) => void;
}

export const Stage4MiniChallenges: React.FC<Stage4MiniChallengesProps> = ({
  topic,
  challenges,
  onNext,
  onPrev,
  onAwardXP,
}) => {
  const [answers, setAnswers] = useState<{ [challengeId: string]: number }>({});
  const [awardedChallenges, setAwardedChallenges] = useState<{ [challengeId: string]: boolean }>({});

  const handleSelectOption = (challengeId: string, optionIdx: number, correctIdx: number) => {
    setAnswers((prev) => ({ ...prev, [challengeId]: optionIdx }));

    if (optionIdx === correctIdx && !awardedChallenges[challengeId]) {
      setAwardedChallenges((prev) => ({ ...prev, [challengeId]: true }));
      onAwardXP(15);
    }
  };

  // Enforce answering all challenge questions
  const answeredCount = challenges.filter((c) => answers[c.id] !== undefined).length;
  const allChallengesAnswered = challenges.length > 0 && answeredCount === challenges.length;

  const handleProceed = () => {
    if (!allChallengesAnswered) return;
    const total = challenges.length;
    let correct = 0;
    challenges.forEach((c) => {
      if (answers[c.id] === c.correct_answer) {
        correct += 1;
      }
    });
    onNext({ total, correct });
  };

  return (
    <div className="w-full max-w-3xl mx-auto animate-pop-in space-y-6 pb-12">
      {/* Header Banner */}
      <div className="flex items-center justify-between">
        <button
          onClick={onPrev}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-2xs transition cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Example</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xs font-black uppercase tracking-wider text-lavender-800 bg-lavender-100 border border-lavender-200 px-3 py-1 rounded-full">
            Stage 4 of 5 • Challenges
          </span>
          <div className="flex items-center gap-1 text-xs font-bold text-amber-900 bg-softyellow-100 border border-softyellow-300 px-2.5 py-1 rounded-full shadow-2xs">
            <Award className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
            <span>+15 XP per correct</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-3xl p-6 sm:p-9 shadow-soft border border-lavender-100 space-y-8">
        <div>
          <div className="flex items-center gap-2 text-lavender-600 mb-1.5 font-bold text-xs uppercase tracking-wider">
            <Zap className="w-4 h-4 text-amber-500" />
            <span>Confirm Your Understanding</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            ⚡ Quick Challenges on {topic}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-1.5 leading-relaxed font-normal">
            Answer each scenario ({answeredCount}/{challenges.length} completed) to unlock the Feynman Teach-Back stage.
          </p>
        </div>

        {/* Challenges List */}
        <div className="space-y-6">
          {challenges.map((challenge, idx) => {
            const hasAnswered = answers[challenge.id] !== undefined;
            const userAnswer = answers[challenge.id];
            const isCorrect = userAnswer === challenge.correct_answer;

            return (
              <div
                key={challenge.id}
                className="rounded-2xl border-2 border-slate-100 p-5 sm:p-6 bg-slate-50/50 hover:bg-white hover:border-lavender-200 transition-all space-y-4"
              >
                <div className="flex items-start gap-3">
                  <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-amber-500 text-white font-black text-xs flex items-center justify-center flex-shrink-0 shadow-xs mt-0.5">
                    Q{idx + 1}
                  </span>
                  <div className="space-y-1 flex-1">
                    <h3 className="text-base sm:text-lg font-black text-slate-900 leading-snug">
                      {challenge.question}
                    </h3>
                  </div>
                </div>

                {/* Option Cards */}
                <div className="grid grid-cols-1 gap-2.5 pt-1">
                  {challenge.options.map((opt, optIdx) => {
                    const isSelected = userAnswer === optIdx;
                    const isThisCorrect = optIdx === challenge.correct_answer;

                    let cardStyle =
                      'bg-white border-slate-200 hover:border-lavender-400 text-slate-900 shadow-2xs font-semibold';
                    if (hasAnswered) {
                      if (isThisCorrect) {
                        cardStyle =
                          'bg-softgreen-50 border-softgreen-500 text-softgreen-950 font-black shadow-xs';
                      } else if (isSelected) {
                        cardStyle =
                          'bg-softcoral-50 border-softcoral-500 text-softcoral-950 font-bold';
                      } else {
                        cardStyle = 'bg-white border-slate-200 text-slate-400 opacity-50';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        onClick={() =>
                          handleSelectOption(challenge.id, optIdx, challenge.correct_answer)
                        }
                        disabled={hasAnswered && isCorrect}
                        className={`text-left p-4 rounded-xl border-2 transition-all focus:outline-none focus:ring-2 focus:ring-lavender-400 flex items-center justify-between gap-3 cursor-pointer ${cardStyle}`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 font-mono text-xs font-black flex items-center justify-center flex-shrink-0">
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span className="text-sm sm:text-base">{opt}</span>
                        </div>

                        {hasAnswered && isThisCorrect && (
                          <CheckCircle2 className="w-5 h-5 text-softgreen-600 flex-shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Feedback Box */}
                {hasAnswered && (
                  <div
                    className={`p-4 rounded-xl text-xs sm:text-sm flex items-start gap-2.5 leading-relaxed animate-pop-in ${
                      isCorrect
                        ? 'bg-softgreen-50 text-softgreen-900 border border-softgreen-300'
                        : 'bg-softcoral-50 text-softcoral-900 border border-softcoral-300'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-softgreen-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="font-black">🎉 Nice! You got it. (+15 XP) </span>
                          <span>{challenge.explanation}</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="w-4 h-4 text-softcoral-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="font-black">Almost! </span>
                          <span>{challenge.explanation} Try selecting the correct option.</span>
                        </div>
                      </>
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
        allChallengesAnswered
          ? 'bg-white shadow-soft-lg border-lavender-300'
          : 'bg-slate-50 border-slate-200'
      }`}>
        <div className="text-center sm:text-left">
          <span className="text-xs font-bold uppercase tracking-wider text-lavender-600 block">
            {allChallengesAnswered ? 'All Challenges Answered!' : `Answer All Challenges (${answeredCount}/${challenges.length})`}
          </span>
          <p className="text-sm font-extrabold text-slate-900">
            {allChallengesAnswered
              ? `Explain ${topic} in your own words to prove complete mastery`
              : 'Complete every challenge above before attempting the teach-back'}
          </p>
        </div>

        <button
          onClick={handleProceed}
          disabled={!allChallengesAnswered}
          className={`w-full sm:w-auto px-8 py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-3 transition-all ${
            allChallengesAnswered
              ? 'text-white bg-gradient-to-r from-lavender-600 to-softblue-500 hover:from-lavender-700 hover:to-softblue-600 shadow-md shadow-lavender-500/30 cursor-pointer active:scale-95'
              : 'text-slate-400 bg-slate-200 cursor-not-allowed'
          }`}
        >
          {!allChallengesAnswered && <Lock className="w-4 h-4" />}
          <span>
            {allChallengesAnswered ? 'Ready to Teach Back (+10 XP)' : `Answer All (${answeredCount}/${challenges.length})`}
          </span>
          {allChallengesAnswered && <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />}
        </button>
      </div>
    </div>
  );
};
