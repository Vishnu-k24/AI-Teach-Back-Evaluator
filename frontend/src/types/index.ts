export type UserRole = 'student' | 'teacher';

export interface UserProfile {
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface BigPicture {
  one_sentence: string;
  analogy: string;
  why_it_matters: string;
  mental_model: string;
  simple_rule?: string;
  real_world_use?: string;
  analogy_title?: string;
}

export interface QuickCheck {
  question: string;
  options: string[];
  correct_answer: number;
  explanation: string;
}

export interface ConceptItem {
  title: string;
  simple_explanation: string;
  example: string;
  quick_check: QuickCheck;
}

export interface ExampleStep {
  step_number: number;
  action: string;
  description: string;
  visual_state: string;
}

export interface InteractiveExample {
  title: string;
  steps: ExampleStep[];
}

export interface MiniChallenge {
  id: string;
  question: string;
  options: string[];
  correct_answer: number;
  explanation: string;
}

export interface LearningMission {
  topic: string;
  big_picture: BigPicture;
  concepts: ConceptItem[];
  interactive_example: InteractiveExample;
  mini_challenges: MiniChallenge[];
}

export interface EvaluationScores {
  concept_accuracy: number; // 0 - 40
  completeness: number;     // 0 - 30
  clarity: number;          // 0 - 20
  application: number;      // 0 - 10
}

export interface EvaluationResult {
  overall_score: number;    // 0 - 100
  mastery_level: 'Concept Master' | 'Strong Understanding' | 'Getting There' | 'Keep Exploring';
  scores: EvaluationScores;
  strengths: string[];
  missing_concepts: string[];
  next_focus: string[];
  encouragement: string;
  xp_earned: number;
}

export interface EvaluationPayload {
  topic: string;
  learning_content: LearningMission;
  student_explanation: string;
  challenge_score?: { total: number; correct: number };
  previous_score?: number | null;
}

export type LearningStage =
  | 'landing'
  | 'big_picture'
  | 'breakdown'
  | 'example'
  | 'challenges'
  | 'teach'
  | 'results';
