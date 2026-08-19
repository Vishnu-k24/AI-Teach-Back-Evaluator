import { LearningMission, EvaluationPayload, EvaluationResult, UserProfile } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export interface AuthResponse {
  message: string;
  user: UserProfile & { id?: number; xp?: number; streak?: number };
}

export interface DemoUsersResponse {
  users: (UserProfile & { id: number; xp: number; streak: number })[];
}

class ApiService {
  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;

    try {
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        const message = data?.error || `Request failed with status ${response.status}`;
        throw new Error(message);
      }

      return data as T;
    } catch (err: unknown) {
      if (err instanceof TypeError && err.message.includes('fetch')) {
        throw new Error('Backend server is unreachable. Please verify that the Flask backend is running on http://localhost:5000.');
      }
      if (err instanceof Error) {
        throw err;
      }
      throw new Error('An unexpected error occurred. Please try again.');
    }
  }

  /**
   * Authenticate with SQLite database backend
   */
  async login(email: string, password: string): Promise<AuthResponse> {
    return this.request<AuthResponse>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  /**
   * Register new student or teacher into SQLite database
   */
  async signup(name: string, email: string, password: string, role: 'student' | 'teacher'): Promise<AuthResponse> {
    return this.request<AuthResponse>('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ name, email, password, role }),
    });
  }

  /**
   * Get authorized demo users (5 students + 1 teacher) from SQLite database
   */
  async getAuthorizedUsers(): Promise<DemoUsersResponse> {
    return this.request<DemoUsersResponse>('/api/auth/users', {
      method: 'GET',
    });
  }

  /**
   * Request a multi-stage interactive learning mission for a topic.
   */
  async generateTopicMission(topic: string): Promise<LearningMission> {
    if (!topic || !topic.trim()) {
      throw new Error('Please enter a topic to explore.');
    }

    return this.request<LearningMission>('/api/topic', {
      method: 'POST',
      body: JSON.stringify({ topic: topic.trim() }),
    });
  }

  /**
   * Submit student explanation and challenge performance for AI teach-back evaluation.
   */
  async evaluateExplanation(payload: EvaluationPayload): Promise<EvaluationResult> {
    if (!payload.student_explanation || payload.student_explanation.trim().length < 10) {
      throw new Error('Please provide an explanation with at least 10 characters.');
    }

    return this.request<EvaluationResult>('/api/evaluate', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }
}

export const api = new ApiService();
export default api;
