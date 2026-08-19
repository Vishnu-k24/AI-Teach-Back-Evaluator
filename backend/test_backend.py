"""
Unit tests for TeachBack Flask API, Gamified AI Service, and SQLite Authentication.
"""

import json
import pytest
from app import app


@pytest.fixture
def client():
    app.config["TESTING"] = True
    with app.test_client() as client:
        yield client


def test_health_endpoint(client):
    """Test health check returns status healthy and database connected."""
    response = client.get("/api/health")
    assert response.status_code == 200
    data = response.get_json()
    assert data["status"] == "healthy"
    assert "ai_live" in data
    assert "database" in data


def test_auth_demo_users_list(client):
    """Test getting pre-seeded authorized users (Prof. Aravind, Vishnu, Shakthi, Tokyo, Vekshitha, Rio)."""
    response = client.get("/api/auth/users")
    assert response.status_code == 200
    data = response.get_json()
    assert "users" in data
    users = data["users"]
    assert len(users) >= 6

    names = [u["name"] for u in users]
    assert "Prof. Aravind" in names
    assert "Vishnu" in names
    assert "Shakthi" in names
    assert "Tokyo" in names
    assert "Vekshitha" in names
    assert "Rio" in names


def test_auth_login_teacher_success(client):
    """Test teacher login with Prof. Aravind's credentials."""
    response = client.post(
        "/api/auth/login",
        data=json.dumps({"email": "aravind@teachback.edu", "password": "password123"}),
        content_type="application/json",
    )
    assert response.status_code == 200
    data = response.get_json()
    assert data["message"] == "Login successful"
    assert data["user"]["role"] == "teacher"
    assert data["user"]["name"] == "Prof. Aravind"


def test_auth_login_student_success(client):
    """Test student login with Vishnu's credentials."""
    response = client.post(
        "/api/auth/login",
        data=json.dumps({"email": "vishnu@teachback.edu", "password": "password123"}),
        content_type="application/json",
    )
    assert response.status_code == 200
    data = response.get_json()
    assert data["message"] == "Login successful"
    assert data["user"]["role"] == "student"
    assert data["user"]["name"] == "Vishnu"


def test_auth_login_vekshitha_success(client):
    """Test student login with Vekshitha's credentials."""
    response = client.post(
        "/api/auth/login",
        data=json.dumps({"email": "vekshitha@teachback.edu", "password": "password123"}),
        content_type="application/json",
    )
    assert response.status_code == 200
    data = response.get_json()
    assert data["message"] == "Login successful"
    assert data["user"]["name"] == "Vekshitha"


def test_auth_login_rio_success(client):
    """Test student login with Rio's credentials."""
    response = client.post(
        "/api/auth/login",
        data=json.dumps({"email": "rio@teachback.edu", "password": "password123"}),
        content_type="application/json",
    )
    assert response.status_code == 200
    data = response.get_json()
    assert data["message"] == "Login successful"
    assert data["user"]["name"] == "Rio"


def test_auth_login_invalid_password(client):
    """Test login failure with wrong password."""
    response = client.post(
        "/api/auth/login",
        data=json.dumps({"email": "vishnu@teachback.edu", "password": "wrongpassword"}),
        content_type="application/json",
    )
    assert response.status_code == 401
    data = response.get_json()
    assert "error" in data


def test_generate_topic_mission_valid(client):
    """Test generating a 4-stage learning mission for a valid topic."""
    response = client.post(
        "/api/topic",
        data=json.dumps({"topic": "Binary Search Trees"}),
        content_type="application/json",
    )
    assert response.status_code == 200
    data = response.get_json()
    assert data["topic"] == "Binary Search Trees"
    assert "big_picture" in data
    assert "concepts" in data and len(data["concepts"]) >= 2
    assert "interactive_example" in data
    assert "mini_challenges" in data and len(data["mini_challenges"]) >= 1


def test_evaluate_explanation_gamified_valid(client):
    """Test evaluating student explanation against rubric, returning mastery level and XP."""
    topic_res = client.post(
        "/api/topic",
        data=json.dumps({"topic": "Binary Search Trees"}),
        content_type="application/json",
    )
    mission_data = topic_res.get_json()

    payload = {
        "topic": "Binary Search Trees",
        "learning_content": mission_data,
        "student_explanation": "A binary search tree is a node-based data structure where each node has up to two children. The left subtree contains values smaller than the parent node, and the right subtree contains values greater than the parent. Operations run in logarithmic time O(log n). For example, it is like searching a library shelf.",
        "challenge_score": {"total": 2, "correct": 2},
        "previous_score": None
    }

    response = client.post(
        "/api/evaluate",
        data=json.dumps(payload),
        content_type="application/json",
    )
    assert response.status_code == 200
    data = response.get_json()

    assert "overall_score" in data
    assert "mastery_level" in data
    assert data["mastery_level"] in ["Concept Master", "Strong Understanding", "Getting There", "Keep Exploring"]
    assert "scores" in data


def test_validation_errors(client):
    """Test validation errors for invalid inputs."""
    res1 = client.post("/api/topic", data=json.dumps({"topic": "   "}), content_type="application/json")
    assert res1.status_code == 400

    res2 = client.post(
        "/api/evaluate",
        data=json.dumps({"topic": "BST", "learning_content": {}, "student_explanation": "too short"}),
        content_type="application/json",
    )
    assert res2.status_code == 400
