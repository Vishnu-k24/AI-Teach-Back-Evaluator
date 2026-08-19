"""
Flask backend application for TeachBack.
Provides endpoints for gamified learning mission generation, teach-back mastery evaluation,
and SQLite-backed user authentication for authorized students and teachers.
"""

import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from ai_service import ai_service, AIServiceError
from database import authenticate_user, create_user, get_authorized_demo_users, init_db

load_dotenv()

app = Flask(__name__)
# Enable CORS for all API routes
CORS(app, resources={r"/api/*": {"origins": "*"}})

# Ensure database is initialized
init_db()


@app.route("/api/health", methods=["GET"])
def health_check():
    """Health check endpoint to verify backend status and AI connectivity."""
    return jsonify({
        "status": "healthy",
        "service": "TeachBack Gamified Mission API",
        "ai_live": ai_service.is_live(),
        "model": ai_service.model if ai_service.is_live() else "fallback-heuristic-mode",
        "database": "SQLite (Connected)"
    }), 200


# ---------------------------------------------------------------------------
# Authentication Endpoints
# ---------------------------------------------------------------------------

@app.route("/api/auth/login", methods=["POST"])
def auth_login():
    """
    POST /api/auth/login
    Body: { "email": "alex@teachback.edu", "password": "password123" }
    Authenticates against the SQLite database.
    """
    if not request.is_json:
        return jsonify({"error": "Request body must be JSON."}), 400

    data = request.get_json() or {}
    email = str(data.get("email", "")).strip()
    password = str(data.get("password", "")).strip()

    if not email or not password:
        return jsonify({"error": "Email and password are required."}), 400

    user = authenticate_user(email=email, password=password)
    if not user:
        return jsonify({"error": "Invalid email or password. Please check your credentials."}), 401

    return jsonify({"message": "Login successful", "user": user}), 200


@app.route("/api/auth/signup", methods=["POST"])
def auth_signup():
    """
    POST /api/auth/signup
    Body: { "name": "New Student", "email": "new@teachback.edu", "password": "password123", "role": "student" }
    Registers a new user into SQLite database.
    """
    if not request.is_json:
        return jsonify({"error": "Request body must be JSON."}), 400

    data = request.get_json() or {}
    name = str(data.get("name", "")).strip()
    email = str(data.get("email", "")).strip()
    password = str(data.get("password", "")).strip()
    role = str(data.get("role", "student")).strip()

    if not name or not email or not password:
        return jsonify({"error": "Name, email, and password are required."}), 400

    if len(password) < 6:
        return jsonify({"error": "Password must be at least 6 characters."}), 400

    try:
        new_user = create_user(name=name, email=email, password=password, role=role)
        return jsonify({"message": "Registration successful", "user": new_user}), 201
    except ValueError as e:
        return jsonify({"error": str(e)}), 409
    except Exception as e:
        app.logger.error(f"Error registering user: {e}")
        return jsonify({"error": "Failed to create account. Please try again."}), 500


@app.route("/api/auth/users", methods=["GET"])
def get_demo_users():
    """
    GET /api/auth/users
    Returns the list of seeded authorized accounts (5 students + 1 teacher).
    """
    try:
        users = get_authorized_demo_users()
        return jsonify({"users": users}), 200
    except Exception as e:
        app.logger.error(f"Error fetching authorized accounts: {e}")
        return jsonify({"error": "Failed to fetch accounts."}), 500


# ---------------------------------------------------------------------------
# Learning Mission & Evaluation Endpoints
# ---------------------------------------------------------------------------

@app.route("/api/topic", methods=["POST"])
def generate_topic_mission():
    """
    POST /api/topic
    Body: { "topic": "Binary Search Trees" }
    Generates a structured 4-stage learning mission.
    """
    if not request.is_json:
        return jsonify({"error": "Request body must be JSON."}), 400

    data = request.get_json()
    if not data or "topic" not in data:
        return jsonify({"error": "Missing required field: 'topic'."}), 400

    topic = str(data.get("topic", "")).strip()
    if not topic:
        return jsonify({"error": "Topic field cannot be empty."}), 400

    if len(topic) > 120:
        return jsonify({"error": "Topic is too long (maximum 120 characters)."}), 400

    try:
        mission = ai_service.generate_topic_mission(topic)
        return jsonify(mission), 200
    except AIServiceError as e:
        return jsonify({"error": str(e)}), 502
    except Exception as e:
        app.logger.error(f"Unexpected error in /api/topic: {e}")
        return jsonify({"error": "Unable to design learning mission. Please try again."}), 500


@app.route("/api/evaluate", methods=["POST"])
def evaluate_explanation():
    """
    POST /api/evaluate
    Body: {
      "topic": "Binary Search Trees",
      "learning_content": { ... },
      "student_explanation": "...",
      "challenge_score": { "total": 2, "correct": 2 },
      "previous_score": 75
    }
    """
    if not request.is_json:
        return jsonify({"error": "Request body must be JSON."}), 400

    data = request.get_json()
    if not data:
        return jsonify({"error": "Empty request payload."}), 400

    topic = str(data.get("topic", "")).strip()
    if not topic:
        return jsonify({"error": "Missing or empty required field: 'topic'."}), 400

    learning_content = data.get("learning_content") or data.get("learning_context")
    if not isinstance(learning_content, dict):
        return jsonify({"error": "Missing or invalid 'learning_content' object."}), 400

    student_explanation = str(data.get("student_explanation", "")).strip()
    if not student_explanation:
        return jsonify({"error": "Explanation cannot be empty."}), 400

    if len(student_explanation) < 10:
        return jsonify({"error": "Explanation is too brief. Please provide at least a few words."}), 400

    if len(student_explanation) > 5000:
        return jsonify({"error": "Explanation exceeds maximum length limit (5000 characters)."}), 400

    challenge_score = data.get("challenge_score")
    previous_score = data.get("previous_score")
    if previous_score is not None:
        try:
            previous_score = int(previous_score)
        except (ValueError, TypeError):
            previous_score = None

    try:
        evaluation = ai_service.evaluate_explanation(
            topic=topic,
            learning_content=learning_content,
            student_explanation=student_explanation,
            challenge_score=challenge_score,
            previous_score=previous_score,
        )
        return jsonify(evaluation), 200
    except AIServiceError as e:
        return jsonify({"error": str(e)}), 502
    except Exception as e:
        app.logger.error(f"Unexpected error in /api/evaluate: {e}")
        return jsonify({"error": "Unable to evaluate explanation right now. Please try again."}), 500


if __name__ == "__main__":
    port = int(os.getenv("PORT", 5000))
    debug = os.getenv("FLASK_DEBUG", "True").lower() in ["true", "1", "yes"]
    print(f"Starting TeachBack backend on http://localhost:{port} (AI Live: {ai_service.is_live()})")
    app.run(host="0.0.0.0", port=port, debug=debug)
