# TeachBack — Interactive Concept Mastery Engine

> **"Don't just learn it. Teach it."**  
> Learn a concept. Test yourself. Explain it back. Discover what you really understand.

TeachBack is an AI-powered educational application built around the **teach-back method** (active recall / Feynman technique). Rather than presenting learners with a passive wall of text, TeachBack guides students through an interactive 5-stage learning mission:

```text
TOPIC  ──>  UNDERSTAND  ──>  BREAK IT DOWN  ──>  STEP-BY-STEP EXAMPLE  ──>  MINI CHALLENGES  ──>  TEACH BACK  ──>  MASTERY EVALUATION & RETRY
```

---

## 1. The 5-Stage Interactive Learning Mission

1. **Stage 1 — The Big Picture**:
   - One-sentence core intuition.
   - Relatable real-world analogy.
   - Why the concept matters in practice.
   - Quick mental model / rule of thumb.
2. **Stage 2 — Break It Down (Concepts & Quick Checks)**:
   - 3 to 5 bite-sized building blocks (e.g., Root, Left Child, Right Child, Ordering Rule, Search Time).
   - Real-world mini examples.
   - Inline **Quick Check** multiple-choice questions with instant, encouraging feedback (+15 XP per correct check).
3. **Stage 3 — Interactive Step-by-Step Example**:
   - Progressive walkthrough demonstrating the concept in action (e.g. inserting 50 → 30 → 70 → 20 into a BST).
   - "Next Step" / "Previous Step" timeline controls with visual state representation.
4. **Stage 4 — Mini Challenges**:
   - 2 to 3 interactive scenario challenges to confirm comprehension before attempting to explain.
   - Instant celebratory feedback (+15 XP per challenge).
5. **Stage 5 — Teach-Back (Active Recall)**:
   - *"Explain this concept in your own words as if you were teaching it to a beginner."*
   - Key concepts quick reference pills.
   - Generous textarea with real-time character counter ($\ge 100$ characters required for unlocked evaluation).
6. **Stage 6 — Gamified Mastery Report & Retry**:
   - Overall Understanding percentage (e.g., `82%`).
   - Mastery Level Badge:
     - 🏆 **Concept Master** ($90 - 100\%$)
     - ⭐ **Strong Understanding** ($75 - 89\%$)
     - 📚 **Getting There** ($50 - 74\%$)
     - 🌱 **Keep Exploring** ($< 50\%$)
   - Rubric breakdown progress bars (Accuracy 40, Completeness 30, Clarity 20, Application 10).
   - *"⭐ What you understood"* (identified strengths).
   - *"🔍 What needs more attention"* (missing concepts).
   - *"🎯 Your next mission"* (actionable next focus).
   - AI Mentor encouragement summary.
   - **"Give It Another Shot"** button (preserves topic and current draft for iterative refinement).

---

## 2. Gamification System

- **XP Engine**:
  - `+10 XP` for completing each learning stage (Understand, Explore, Example, Challenge).
  - `+15 XP` for each correct Quick Check or Mini Challenge.
  - `+30 to +50 XP` for completing the Teach-Back evaluation.
  - `+20 XP bonus` for beating your previous score!
- **Persistent Progress Tracker**:
  - Live XP counter (`⭐ 120 XP`) and horizontal mission stepper (`● Understand ─ ● Explore ─ ● Step-by-Step ─ ○ Challenge ─ ○ Teach ─ ○ Master`).
  - Stored in frontend `localStorage`.

---

## 3. Architecture & Tech Stack

```
[React 18 + Vite + TypeScript + Tailwind CSS] (Frontend on Port 5173)
                   │
                   ▼  HTTP / JSON (services/api.ts)
[Flask + Flask-CORS + Python 3] (Backend on Port 5000)
                   │
                   ├──> [Deterministic Validation & Rubric Bounds Engine]
                   │
                   ├──> [prompts.py] (Instructional Designer & Evaluator Prompts)
                   │
                   └──> [ai_service.py] ──> [OpenAI GPT-4o-mini / Fallback Engine]
```

- **Color System**: Soft educational palette:
  - Primary Lavender: `#8B7CF6`
  - Secondary Soft Blue: `#5B8DEF`
  - Accent Soft Yellow: `#F5C76A`
  - Success Soft Green: `#5CC98A`
  - Caution Soft Coral: `#EF7D7D`
  - Background: `#F8F7FF`

---

## 4. Local Setup & Running Guide

### Backend (Port 5000)
```bash
cd backend
python -m venv venv
# Windows: venv\Scripts\activate  |  macOS/Linux: source venv/bin/activate
pip install -r requirements.txt

# (Optional) Add your OpenAI API key in .env
# If omitted, TeachBack runs in smart heuristic demo mode
cp .env.example .env

python app.py
```

### Frontend (Port 5173)
```bash
cd frontend
npm install
npm run dev
```
Open **`http://localhost:5173`** in your browser.

### Automated Tests
```bash
cd backend
pytest test_backend.py
```

---

## 5. API Endpoints Reference

### 1. `POST /api/topic`
Generates a 4-stage interactive learning mission (Big Picture, Concepts + Quick Checks, Interactive Example, Mini Challenges).

### 2. `POST /api/evaluate`
Evaluates student explanation against the fixed 100-point rubric, incorporating challenge performance and calculating mastery tier & XP.

### 3. `GET /api/health`
Health check and AI service status.
