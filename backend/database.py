"""
Database Layer for TeachBack.
Uses SQLite to store and manage authorized students and teachers,
seeded with 5 students and 1 teacher with secure password hashing.
"""

import os
import sqlite3
from typing import Optional, Dict, Any, List
from werkzeug.security import generate_password_hash, check_password_hash

DB_PATH = os.path.join(os.path.dirname(__file__), "teachback.db")


def get_db_connection() -> sqlite3.Connection:
    """Create and return a database connection with row dictionary access."""
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db(reset_if_needed: bool = True) -> None:
    """Initialize database tables and seed authorized accounts (5 students, 1 teacher)."""
    conn = get_db_connection()
    cursor = conn.cursor()

    # Create Users Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL COLLATE NOCASE,
        password_hash TEXT NOT NULL,
        role TEXT NOT NULL CHECK(role IN ('student', 'teacher')),
        avatar TEXT DEFAULT '',
        xp INTEGER DEFAULT 265,
        streak INTEGER DEFAULT 5,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    """)

    # Check if Vekshitha and Rio already exist; if not, reseed
    cursor.execute("SELECT id FROM users WHERE email IN ('vekshitha@teachback.edu', 'rio@teachback.edu')")
    found = cursor.fetchall()

    if len(found) < 2:
        print("[Database] Seeding/Updating authorized accounts for Prof. Aravind & 5 students...")
        # Clear legacy seeded default accounts to ensure clean state
        cursor.execute("DELETE FROM users WHERE email IN ('sarah@teachback.edu', 'alex@teachback.edu', 'maya@teachback.edu', 'leo@teachback.edu', 'samir@teachback.edu', 'chloe@teachback.edu')")

        default_accounts = [
            # 1 Authorized Teacher
            {
                "name": "Prof. Aravind",
                "email": "aravind@teachback.edu",
                "password": "password123",
                "role": "teacher",
                "avatar": "A",
                "xp": 1850,
                "streak": 24,
            },
            # 5 Authorized Students
            {
                "name": "Vishnu",
                "email": "vishnu@teachback.edu",
                "password": "password123",
                "role": "student",
                "avatar": "V",
                "xp": 520,
                "streak": 7,
            },
            {
                "name": "Shakthi",
                "email": "shakthi@teachback.edu",
                "password": "password123",
                "role": "student",
                "avatar": "S",
                "xp": 1190,
                "streak": 12,
            },
            {
                "name": "Tokyo",
                "email": "tokyo@teachback.edu",
                "password": "password123",
                "role": "student",
                "avatar": "T",
                "xp": 980,
                "streak": 9,
            },
            {
                "name": "Vekshitha",
                "email": "vekshitha@teachback.edu",
                "password": "password123",
                "role": "student",
                "avatar": "V",
                "xp": 640,
                "streak": 6,
            },
            {
                "name": "Rio",
                "email": "rio@teachback.edu",
                "password": "password123",
                "role": "student",
                "avatar": "R",
                "xp": 410,
                "streak": 4,
            },
        ]

        for acc in default_accounts:
            cursor.execute("SELECT id FROM users WHERE email = ?", (acc["email"],))
            existing = cursor.fetchone()
            pw_hash = generate_password_hash(acc["password"])

            if not existing:
                cursor.execute(
                    """
                    INSERT INTO users (name, email, password_hash, role, avatar, xp, streak)
                    VALUES (?, ?, ?, ?, ?, ?, ?)
                    """,
                    (
                        acc["name"],
                        acc["email"],
                        pw_hash,
                        acc["role"],
                        acc["avatar"],
                        acc["xp"],
                        acc["streak"],
                    ),
                )
            else:
                # Update name, avatar and password hash if existing
                cursor.execute(
                    """
                    UPDATE users SET name = ?, avatar = ?, password_hash = ? WHERE email = ?
                    """,
                    (acc["name"], acc["avatar"], pw_hash, acc["email"]),
                )
        conn.commit()
        print("[Database] Seeded 6 authorized accounts: Prof. Aravind, Vishnu, Shakthi, Tokyo, Vekshitha, Rio.")

    conn.close()


def authenticate_user(email: str, password: str) -> Optional[Dict[str, Any]]:
    """Authenticate a user by email and password against the SQLite database."""
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM users WHERE email = ?", (email.strip().lower(),))
    user = cursor.fetchone()
    conn.close()

    if not user:
        return None

    if check_password_hash(user["password_hash"], password.strip()):
        return {
            "id": user["id"],
            "name": user["name"],
            "email": user["email"],
            "role": user["role"],
            "avatar": user["avatar"] or user["name"][:1].upper(),
            "xp": user["xp"],
            "streak": user["streak"],
        }
    return None


def create_user(name: str, email: str, password: str, role: str = "student") -> Dict[str, Any]:
    """Register a new student or teacher into the database."""
    name = name.strip()
    email = email.strip().lower()
    role = role.strip().lower()

    if role not in ("student", "teacher"):
        role = "student"

    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT id FROM users WHERE email = ?", (email,))
    if cursor.fetchone():
        conn.close()
        raise ValueError("An account with this email already exists.")

    pw_hash = generate_password_hash(password)
    avatar = name[:1].upper() if name else "U"

    cursor.execute(
        """
        INSERT INTO users (name, email, password_hash, role, avatar, xp, streak)
        VALUES (?, ?, ?, ?, ?, 265, 1)
        """,
        (name, email, pw_hash, role, avatar),
    )
    user_id = cursor.lastrowid
    conn.commit()
    conn.close()

    return {
        "id": user_id,
        "name": name,
        "email": email,
        "role": role,
        "avatar": avatar,
        "xp": 265,
        "streak": 1,
    }


def get_authorized_demo_users() -> List[Dict[str, Any]]:
    """Fetch all seeded authorized accounts for quick testing and display."""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT id, name, email, role, avatar, xp, streak FROM users ORDER BY role DESC, id ASC")
    rows = cursor.fetchall()
    conn.close()

    return [
        {
            "id": r["id"],
            "name": r["name"],
            "email": r["email"],
            "role": r["role"],
            "avatar": r["avatar"],
            "xp": r["xp"],
            "streak": r["streak"],
        }
        for r in rows
    ]


# Auto-initialize on module load
init_db()
