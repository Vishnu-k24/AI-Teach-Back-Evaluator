import { useState, useEffect } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { AuthScreen } from './components/AuthScreen';
import { MissionNavbar } from './components/MissionNavbar';
import { DashboardSidebar } from './components/DashboardSidebar';
import { MissionSidebar } from './components/MissionSidebar';
import { LandingScreen } from './components/LandingScreen';
import { TeacherDashboard } from './components/TeacherDashboard';
import { ProgressView } from './components/ProgressView';
import { LeaderboardView } from './components/LeaderboardView';
import { AchievementsView } from './components/AchievementsView';
import { QuestsView } from './components/QuestsView';
import { SettingsView } from './components/SettingsView';
import { Stage1BigPicture } from './components/Stage1BigPicture';
import { Stage2Breakdown } from './components/Stage2Breakdown';
import { Stage3InteractiveExample } from './components/Stage3InteractiveExample';
import { Stage4MiniChallenges } from './components/Stage4MiniChallenges';
import { Stage5TeachBack } from './components/Stage5TeachBack';
import { GamifiedResults } from './components/GamifiedResults';
import { LoadingOverlay } from './components/LoadingOverlay';
import { ErrorBanner } from './components/ErrorBanner';
import { api } from './services/api';
import { LearningStage, LearningMission, EvaluationResult, UserProfile } from './types';

const XP_STORAGE_KEY = 'teachback_xp';
const USER_STORAGE_KEY = 'teachback_user';

export function App() {
  const [showSplash, setShowSplash] = useState(true);

  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem(USER_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [activeSidebarTab, setActiveSidebarTab] = useState(() => {
    return user?.role === 'teacher' ? 'classroom' : 'home';
  });

  const [stage, setStage] = useState<LearningStage>('landing');
  const [maxUnlockedStageIndex, setMaxUnlockedStageIndex] = useState(0);
  const [mission, setMission] = useState<LearningMission | null>(null);
  const [studentExplanation, setStudentExplanation] = useState('');
  const [challengeScore, setChallengeScore] = useState<{ total: number; correct: number } | null>(null);
  const [evaluationResult, setEvaluationResult] = useState<EvaluationResult | null>(null);
  const [previousScore, setPreviousScore] = useState<number | null>(null);

  const [xp, setXp] = useState(() => {
    try {
      const saved = localStorage.getItem(XP_STORAGE_KEY);
      return saved ? parseInt(saved, 10) || 265 : 265;
    } catch {
      return 265;
    }
  });

  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    try { localStorage.setItem(XP_STORAGE_KEY, xp.toString()); } catch { /* ignore */ }
  }, [xp]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    } catch { /* ignore */ }
  }, [user]);

  const awardXP = (amount: number) => setXp((prev) => prev + amount);

  const handleLogin = (newUser: UserProfile) => {
    setUser(newUser);
    setActiveSidebarTab(newUser.role === 'teacher' ? 'classroom' : 'home');
    setErrorMessage(null);
  };

  const handleLogout = () => {
    setUser(null);
    setStage('landing');
    setMission(null);
    setStudentExplanation('');
    setChallengeScore(null);
    setEvaluationResult(null);
    setMaxUnlockedStageIndex(0);
  };

  const handleResetProgress = () => {
    setXp(0);
    try {
      localStorage.removeItem(XP_STORAGE_KEY);
    } catch { /* ignore */ }
  };

  const handleStartMission = async (topic: string) => {
    setIsLoading(true);
    setLoadingMessage(`Designing an interactive mission for ${topic}...`);
    setErrorMessage(null);

    try {
      const missionData = await api.generateTopicMission(topic);
      setMission(missionData);
      setStudentExplanation('');
      setChallengeScore(null);
      setEvaluationResult(null);
      setPreviousScore(null);
      setMaxUnlockedStageIndex(0);
      setStage('big_picture');
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to design learning mission.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleNextFromBigPicture = () => {
    awardXP(10);
    setMaxUnlockedStageIndex((prev) => Math.max(prev, 1));
    setStage('breakdown');
  };

  const handleNextFromBreakdown = () => {
    awardXP(10);
    setMaxUnlockedStageIndex((prev) => Math.max(prev, 2));
    setStage('example');
  };

  const handleNextFromExample = () => {
    awardXP(10);
    setMaxUnlockedStageIndex((prev) => Math.max(prev, 3));
    setStage('challenges');
  };

  const handleNextFromChallenges = (score: { total: number; correct: number }) => {
    setChallengeScore(score);
    awardXP(10);
    setMaxUnlockedStageIndex((prev) => Math.max(prev, 4));
    setStage('teach');
  };

  const handleSubmitTeachBack = async (explanation: string) => {
    if (!mission) return;
    setStudentExplanation(explanation);
    setIsLoading(true);
    setLoadingMessage('Evaluating your teach-back explanation...');
    setErrorMessage(null);

    try {
      const result = await api.evaluateExplanation({
        topic: mission.topic,
        learning_content: mission,
        student_explanation: explanation,
        challenge_score: challengeScore || undefined,
        previous_score: previousScore,
      });
      setEvaluationResult(result);
      if (result.xp_earned) awardXP(result.xp_earned);
      setPreviousScore(result.overall_score);
      setMaxUnlockedStageIndex(5);
      setStage('results');
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to evaluate teach-back.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleTryAgain = () => {
    setErrorMessage(null);
    setStage('teach');
  };

  const handleReset = () => {
    setStage('landing');
    setMission(null);
    setStudentExplanation('');
    setChallengeScore(null);
    setEvaluationResult(null);
    setPreviousScore(null);
    setErrorMessage(null);
    setMaxUnlockedStageIndex(0);
    setActiveSidebarTab(user?.role === 'teacher' ? 'classroom' : 'home');
  };

  // 1. Splash Screen
  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  // 2. Auth Screen
  if (!user) {
    return <AuthScreen onLogin={handleLogin} />;
  }

  const isMissionActive = stage !== 'landing';
  const isTeacher = user.role === 'teacher';

  return (
    <div className="min-h-screen bg-appbg flex flex-col selection:bg-lavender-200 selection:text-lavender-900">
      <MissionNavbar
        currentStage={stage}
        xp={xp}
        user={user}
        activeTab={activeSidebarTab}
        onSelectTab={(tab) => {
          if (isMissionActive) {
            handleReset();
          }
          setActiveSidebarTab(tab);
        }}
        onReset={handleReset}
        onLogout={handleLogout}
      />

      <div className="flex-1 flex">
        {/* Dashboard Sidebar (visible during exploration & dashboard views) */}
        {!isMissionActive && (
          <DashboardSidebar
            activeTab={activeSidebarTab}
            role={user.role}
            onSelectTab={setActiveSidebarTab}
          />
        )}

        <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-6">
          {errorMessage && (
            <ErrorBanner message={errorMessage} onDismiss={() => setErrorMessage(null)} />
          )}

          {/* DASHBOARD VIEWS */}
          {!isMissionActive && (
            <>
              {/* TEACHER-SPECIFIC DASHBOARD */}
              {isTeacher && (activeSidebarTab === 'classroom' || activeSidebarTab === 'submissions') && (
                <TeacherDashboard
                  user={user}
                  onPreviewMissionAsStudent={handleStartMission}
                />
              )}

              {/* MISSION EXPLORATION (Available to both students & teachers) */}
              {(activeSidebarTab === 'home' || activeSidebarTab === 'explore') && (
                <LandingScreen
                  user={user}
                  xp={xp}
                  onStartMission={handleStartMission}
                  isLoading={isLoading}
                />
              )}

              {activeSidebarTab === 'progress' && (
                <ProgressView
                  user={user}
                  xp={xp}
                  onStartMission={handleStartMission}
                />
              )}

              {activeSidebarTab === 'leaderboard' && (
                <LeaderboardView
                  user={user}
                  xp={xp}
                />
              )}

              {activeSidebarTab === 'badges' && (
                <AchievementsView
                  xp={xp}
                />
              )}

              {activeSidebarTab === 'quests' && (
                <QuestsView
                  onAwardXP={awardXP}
                />
              )}

              {activeSidebarTab === 'settings' && (
                <SettingsView
                  user={user}
                  onUpdateUser={setUser}
                  onResetProgress={handleResetProgress}
                />
              )}
            </>
          )}

          {/* ACTIVE MISSION VIEWS */}
          {isMissionActive && mission && (
            <div className="flex flex-col lg:flex-row gap-5 items-start">
              <MissionSidebar
                topic={mission.topic}
                currentStage={stage}
                maxUnlockedStageIndex={maxUnlockedStageIndex}
                xp={xp}
                onNavigateStage={setStage}
                onExitMission={handleReset}
              />

              <div className="flex-1 w-full">
                {stage === 'big_picture' && (
                  <Stage1BigPicture
                    topic={mission.topic}
                    bigPicture={mission.big_picture}
                    onNext={handleNextFromBigPicture}
                    onBackToTopic={handleReset}
                  />
                )}
                {stage === 'breakdown' && (
                  <Stage2Breakdown
                    topic={mission.topic}
                    concepts={mission.concepts}
                    onNext={handleNextFromBreakdown}
                    onPrev={() => setStage('big_picture')}
                    onAwardXP={awardXP}
                  />
                )}
                {stage === 'example' && (
                  <Stage3InteractiveExample
                    topic={mission.topic}
                    example={mission.interactive_example}
                    onNext={handleNextFromExample}
                    onPrev={() => setStage('breakdown')}
                  />
                )}
                {stage === 'challenges' && (
                  <Stage4MiniChallenges
                    topic={mission.topic}
                    challenges={mission.mini_challenges}
                    onNext={handleNextFromChallenges}
                    onPrev={() => setStage('example')}
                    onAwardXP={awardXP}
                  />
                )}
                {stage === 'teach' && (
                  <Stage5TeachBack
                    mission={mission}
                    initialExplanation={studentExplanation}
                    onSubmit={handleSubmitTeachBack}
                    onPrev={() => setStage('challenges')}
                    isLoading={isLoading}
                  />
                )}
                {stage === 'results' && evaluationResult && (
                  <GamifiedResults
                    mission={mission}
                    result={evaluationResult}
                    onTryAgain={handleTryAgain}
                    onNewTopic={handleReset}
                  />
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      {isLoading && <LoadingOverlay message={loadingMessage} />}

      <footer className="border-t border-lavender-100/80 bg-white/80 py-4 text-center text-xs text-slate-400">
        TeachBack — The Gamified Active Recall Platform
      </footer>
    </div>
  );
}

export default App;
