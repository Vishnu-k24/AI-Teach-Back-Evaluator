"""
AI Service layer for TeachBack.
Manages OpenAI API interaction for instructional mission design and multi-dimensional teach-back evaluation,
with robust schema validation, rubric bounds enforcement, and rich fallback heuristics.
"""

import os
import json
import re
from typing import Dict, Any, List
from dotenv import load_dotenv

load_dotenv()

from prompts import (
    LEARNING_DESIGNER_SYSTEM_PROMPT,
    build_learning_mission_prompt,
    EVALUATION_SYSTEM_PROMPT,
    build_evaluation_prompt,
)


class AIServiceError(Exception):
    """Custom exception for AI service errors."""
    pass


class AIService:
    def __init__(self):
        self.api_key = os.getenv("OPENAI_API_KEY", "").strip()
        self.model = os.getenv("OPENAI_MODEL", "gpt-4o-mini")
        self.client = None
        if self.api_key:
            try:
                from openai import OpenAI
                self.client = OpenAI(api_key=self.api_key)
            except Exception as e:
                print(f"[AIService] Failed to initialize OpenAI client: {e}")

    def is_live(self) -> bool:
        """Returns True if OpenAI client is configured with an API key."""
        return self.client is not None

    def generate_topic_mission(self, topic: str) -> Dict[str, Any]:
        """
        Generate a multi-stage progressive learning mission for the topic.
        Returns validated dict with big_picture, concepts (with quick checks),
        interactive_example, and mini_challenges.
        """
        topic = topic.strip()
        if not topic:
            raise ValueError("Topic cannot be empty.")

        if self.client:
            try:
                response = self.client.chat.completions.create(
                    model=self.model,
                    messages=[
                        {"role": "system", "content": LEARNING_DESIGNER_SYSTEM_PROMPT},
                        {"role": "user", "content": build_learning_mission_prompt(topic)},
                    ],
                    response_format={"type": "json_object"},
                    temperature=0.3,
                    max_tokens=1500,
                )
                raw_text = response.choices[0].message.content
                data = json.loads(raw_text)
                return self._validate_mission_data(data, fallback_topic=topic)
            except Exception as e:
                print(f"[AIService] OpenAI generation error: {e}. Falling back to rich designer.")
                return self._fallback_topic_mission(topic)
        else:
            return self._fallback_topic_mission(topic)

    def evaluate_explanation(
        self,
        topic: str,
        learning_content: Dict[str, Any],
        student_explanation: str,
        challenge_score: Dict[str, Any] = None,
        previous_score: int = None,
    ) -> Dict[str, Any]:
        """
        Evaluate student explanation against the fixed 100-point rubric and mini-challenge performance.
        Returns validated score breakdown, mastery level, strengths, missing concepts, next mission, and XP.
        """
        topic = topic.strip()
        student_explanation = student_explanation.strip()

        if not topic:
            raise ValueError("Topic cannot be empty.")
        if len(student_explanation) < 10:
            raise ValueError("Explanation must be at least 10 characters long.")

        if self.client:
            try:
                response = self.client.chat.completions.create(
                    model=self.model,
                    messages=[
                        {"role": "system", "content": EVALUATION_SYSTEM_PROMPT},
                        {
                            "role": "user",
                            "content": build_evaluation_prompt(
                                topic=topic,
                                learning_content=learning_content,
                                student_explanation=student_explanation,
                                challenge_score=challenge_score,
                                previous_score=previous_score,
                            ),
                        },
                    ],
                    response_format={"type": "json_object"},
                    temperature=0.2,
                    max_tokens=1000,
                )
                raw_text = response.choices[0].message.content
                data = json.loads(raw_text)
                return self._validate_evaluation(data, challenge_score=challenge_score, previous_score=previous_score)
            except Exception as e:
                print(f"[AIService] OpenAI evaluation error: {e}. Falling back to rubric evaluator.")
                return self._fallback_evaluation(topic, learning_content, student_explanation, challenge_score, previous_score)
        else:
            return self._fallback_evaluation(topic, learning_content, student_explanation, challenge_score, previous_score)

    # -----------------------------------------------------------------------
    # Mission Validation Helpers
    # -----------------------------------------------------------------------

    def _validate_mission_data(self, data: Any, fallback_topic: str) -> Dict[str, Any]:
        """Ensure multi-stage mission response matches required schema."""
        if not isinstance(data, dict):
            raise AIServiceError("Invalid response format from learning designer.")

        topic = str(data.get("topic", fallback_topic)).strip() or fallback_topic

        # Big Picture
        bp = data.get("big_picture", {})
        if not isinstance(bp, dict):
            bp = {}
        big_picture = {
            "one_sentence": str(bp.get("one_sentence", f"{topic} is a core foundational concept.")).strip(),
            "analogy": str(bp.get("analogy", f"Think of {topic} as a well-organized real-world system.")).strip(),
            "why_it_matters": str(bp.get("why_it_matters", f"It allows systems to operate reliably, efficiently, and predictably.")).strip(),
            "mental_model": str(bp.get("mental_model", f"Follow the clear rules and structured flow of {topic}.")).strip(),
        }

        # Concepts with Quick Checks
        raw_concepts = data.get("concepts", [])
        if not isinstance(raw_concepts, list) or len(raw_concepts) == 0:
            raw_concepts = [
                {
                    "title": f"Core Principle of {topic}",
                    "simple_explanation": f"The foundational rule governing how {topic} operates.",
                    "example": f"Standard implementation of {topic}.",
                    "quick_check": {
                        "question": f"What is the primary role of {topic}?",
                        "options": ["To provide structure and efficiency", "To add unnecessary complexity", "None"],
                        "correct_answer": 0,
                        "explanation": f"{topic} exists to provide structured functionality."
                    }
                }
            ]

        concepts = []
        for i, c in enumerate(raw_concepts):
            if not isinstance(c, dict):
                continue
            title = str(c.get("title", f"Concept {i+1}")).strip()
            explanation = str(c.get("simple_explanation", "")).strip()
            example = str(c.get("example", "")).strip()
            qc = c.get("quick_check", {})
            if not isinstance(qc, dict):
                qc = {}
            options = qc.get("options", ["Correct option", "Distractor 1", "Distractor 2"])
            if not isinstance(options, list) or len(options) < 2:
                options = ["Yes / Correct", "No / Incorrect"]
            correct_idx = self._clamp_int(qc.get("correct_answer", 0), 0, len(options) - 1)

            concepts.append({
                "title": title,
                "simple_explanation": explanation or f"Key aspect of {title}.",
                "example": example or f"Consider {title} in action.",
                "quick_check": {
                    "question": str(qc.get("question", f"What is key about {title}?")).strip(),
                    "options": [str(opt) for opt in options],
                    "correct_answer": correct_idx,
                    "explanation": str(qc.get("explanation", "This aligns with the fundamental principle.")).strip(),
                }
            })

        # Interactive Example
        raw_ie = data.get("interactive_example", {})
        if not isinstance(raw_ie, dict):
            raw_ie = {}
        ie_title = str(raw_ie.get("title", f"Step-by-Step {topic} Walkthrough")).strip()
        raw_steps = raw_ie.get("steps", [])
        if not isinstance(raw_steps, list) or len(raw_steps) == 0:
            raw_steps = [
                {
                    "step_number": 1,
                    "action": "Initialize",
                    "description": f"Set up the baseline state for {topic}.",
                    "visual_state": "[Initial State]"
                },
                {
                    "step_number": 2,
                    "action": "Execute Core Process",
                    "description": f"Apply the primary operation of {topic}.",
                    "visual_state": "[Updated State]"
                }
            ]
        steps = []
        for idx, s in enumerate(raw_steps):
            if not isinstance(s, dict):
                continue
            steps.append({
                "step_number": idx + 1,
                "action": str(s.get("action", f"Step {idx+1}")).strip(),
                "description": str(s.get("description", "")).strip(),
                "visual_state": str(s.get("visual_state", "")).strip(),
            })

        interactive_example = {
            "title": ie_title,
            "steps": steps,
        }

        # Mini Challenges
        raw_mc = data.get("mini_challenges", [])
        if not isinstance(raw_mc, list) or len(raw_mc) == 0:
            raw_mc = [
                {
                    "id": "c1",
                    "question": f"Which of the following best describes {topic}?",
                    "options": ["A structured, reliable approach", "An arbitrary random method", "A deprecated technique"],
                    "correct_answer": 0,
                    "explanation": f"{topic} is built on systematic, reliable rules."
                }
            ]
        mini_challenges = []
        for idx, mc in enumerate(raw_mc):
            if not isinstance(mc, dict):
                continue
            mc_options = mc.get("options", ["Option A", "Option B", "Option C"])
            if not isinstance(mc_options, list) or len(mc_options) < 2:
                mc_options = ["Option A", "Option B"]
            mc_correct = self._clamp_int(mc.get("correct_answer", 0), 0, len(mc_options) - 1)
            mini_challenges.append({
                "id": str(mc.get("id", f"c{idx+1}")),
                "question": str(mc.get("question", f"Challenge {idx+1}")).strip(),
                "options": [str(opt) for opt in mc_options],
                "correct_answer": mc_correct,
                "explanation": str(mc.get("explanation", "Great job recognizing the core logic!")).strip(),
            })

        return {
            "topic": topic,
            "big_picture": big_picture,
            "concepts": concepts,
            "interactive_example": interactive_example,
            "mini_challenges": mini_challenges,
        }

    def _validate_evaluation(
        self, data: Any, challenge_score: Dict[str, Any] = None, previous_score: int = None
    ) -> Dict[str, Any]:
        """Strictly validate evaluation scores, rubric bounds, mastery tier, and XP."""
        if not isinstance(data, dict):
            raise AIServiceError("Malformed evaluation response from AI service.")

        scores = data.get("scores", {})
        if not isinstance(scores, dict):
            scores = {}

        # Rubric bounds:
        # concept_accuracy: 0-40
        # completeness: 0-30
        # clarity: 0-20
        # application: 0-10
        accuracy = self._clamp_int(scores.get("concept_accuracy", 28), 0, 40)
        completeness = self._clamp_int(scores.get("completeness", 22), 0, 30)
        clarity = self._clamp_int(scores.get("clarity", 16), 0, 20)
        application = self._clamp_int(scores.get("application", scores.get("example", 6)), 0, 10)

        # Deterministically enforce overall_score sum consistency
        overall_score = accuracy + completeness + clarity + application

        # Determine Mastery Level
        if overall_score >= 90:
            mastery_level = "Concept Master"
        elif overall_score >= 75:
            mastery_level = "Strong Understanding"
        elif overall_score >= 50:
            mastery_level = "Getting There"
        else:
            mastery_level = "Keep Exploring"

        strengths = data.get("strengths", [])
        if not isinstance(strengths, list) or not strengths:
            strengths = ["Demonstrated good foundational awareness of the topic."]
        else:
            strengths = [str(s).strip() for s in strengths if str(s).strip()]

        missing_concepts = data.get("missing_concepts", [])
        if not isinstance(missing_concepts, list):
            missing_concepts = []
        else:
            missing_concepts = [str(m).strip() for m in missing_concepts if str(m).strip()]

        next_focus = data.get("next_focus", [])
        if not isinstance(next_focus, list) or not next_focus:
            next_focus = ["Elaborate on how the core mechanisms connect with a concrete example."]
        else:
            next_focus = [str(f).strip() for f in next_focus if str(f).strip()]

        encouragement = str(data.get("encouragement", "Fantastic effort explaining this concept in your own words!")).strip()

        # Calculate XP earned (+30 base for teach-back, +10 for score >= 75, +10 for improvement)
        xp_earned = 30
        if overall_score >= 75:
            xp_earned += 15
        if previous_score is not None and overall_score > previous_score:
            xp_earned += 20

        return {
            "overall_score": overall_score,
            "mastery_level": mastery_level,
            "scores": {
                "concept_accuracy": accuracy,
                "completeness": completeness,
                "clarity": clarity,
                "application": application,
            },
            "strengths": strengths,
            "missing_concepts": missing_concepts,
            "next_focus": next_focus,
            "encouragement": encouragement,
            "xp_earned": xp_earned,
        }

    @staticmethod
    def _clamp_int(val: Any, min_val: int, max_val: int) -> int:
        try:
            v = int(round(float(val)))
            return max(min_val, min(max_val, v))
        except (ValueError, TypeError):
            return min_val

    # -----------------------------------------------------------------------
    # Built-in High-Quality Fallbacks for Topics (Offline Demo Mode)
    # -----------------------------------------------------------------------

    def _fallback_topic_mission(self, topic: str) -> Dict[str, Any]:
        """Provides rich instructional missions for standard/arbitrary topics when offline."""
        lower_topic = topic.lower()

        if "binary search" in lower_topic or "bst" in lower_topic:
            return {
                "topic": "Binary Search Trees",
                "big_picture": {
                    "one_sentence": "A Binary Search Tree is a smart tree structure where smaller items go left and larger items go right.",
                    "analogy": "Imagine a librarian organizing books so that smaller-numbered books always sit on the left shelf and larger-numbered books on the right shelf.",
                    "why_it_matters": "It allows computers to search through millions of records in milliseconds by discarding half the remaining data at every single step.",
                    "mental_model": "Ordering Rule: Left < Root < Right at every node."
                },
                "concepts": [
                    {
                        "title": "Root Node",
                        "simple_explanation": "The very top node of the tree where all comparisons begin.",
                        "example": "If 50 is inserted first, 50 becomes the root of the tree.",
                        "quick_check": {
                            "question": "What is the very first starting node in a tree called?",
                            "options": ["The Leaf", "The Root", "The Branch"],
                            "correct_answer": 1,
                            "explanation": "The top-most starting point of any tree structure is called the Root."
                        }
                    },
                    {
                        "title": "Left Subtree (Smaller Values)",
                        "simple_explanation": "Any value strictly smaller than the parent node must be placed on its left side.",
                        "example": "Since 30 < 50, 30 goes directly to the left of 50.",
                        "quick_check": {
                            "question": "Where should a value smaller than the root node be placed?",
                            "options": ["To the left", "To the right", "Anywhere randomly"],
                            "correct_answer": 0,
                            "explanation": "Values smaller than the parent always go to the left side."
                        }
                    },
                    {
                        "title": "Right Subtree (Larger Values)",
                        "simple_explanation": "Any value strictly greater than the parent node must be placed on its right side.",
                        "example": "Since 70 > 50, 70 goes directly to the right of 50.",
                        "quick_check": {
                            "question": "If you insert 70 into a tree with root 50, which direction does it travel?",
                            "options": ["Left", "Right", "It replaces 50"],
                            "correct_answer": 1,
                            "explanation": "70 is greater than 50, so it branches to the right."
                        }
                    },
                    {
                        "title": "Fast Search Efficiency O(log n)",
                        "simple_explanation": "Because you compare and eliminate half the tree at each step, searching is extremely fast.",
                        "example": "In a balanced tree of 1,000 items, finding any number takes only about 10 comparisons.",
                        "quick_check": {
                            "question": "Why is searching a balanced BST faster than checking every single item in an unsorted list?",
                            "options": ["You discard half the search space at each comparison", "It checks all items at once", "It guesses randomly"],
                            "correct_answer": 0,
                            "explanation": "Each decision cuts the remaining candidates in half (logarithmic time)."
                        }
                    }
                ],
                "interactive_example": {
                    "title": "Building a Tree: Inserting [50, 30, 70, 20]",
                    "steps": [
                        {
                            "step_number": 1,
                            "action": "Insert 50",
                            "description": "50 is the first number, so it becomes the Root.",
                            "visual_state": "     (50)\n     /  \\"
                        },
                        {
                            "step_number": 2,
                            "action": "Insert 30",
                            "description": "30 is compared with 50. Since 30 < 50, it goes to the LEFT child.",
                            "visual_state": "     (50)\n     /  \\\n   (30)"
                        },
                        {
                            "step_number": 3,
                            "action": "Insert 70",
                            "description": "70 is compared with 50. Since 70 > 50, it goes to the RIGHT child.",
                            "visual_state": "     (50)\n     /  \\\n   (30) (70)"
                        },
                        {
                            "step_number": 4,
                            "action": "Insert 20",
                            "description": "20 < 50 (go left to 30), then 20 < 30 (go left of 30).",
                            "visual_state": "     (50)\n     /  \\\n   (30) (70)\n   /\n (20)"
                        }
                    ]
                },
                "mini_challenges": [
                    {
                        "id": "c1",
                        "question": "Where would the number 40 be placed in a tree with Root 50 and Left Child 30?",
                        "options": ["To the Left of 30", "To the Right of 30", "To the Right of 50"],
                        "correct_answer": 1,
                        "explanation": "40 is less than 50 (go left to 30), and 40 is greater than 30 (place on the right of 30)!"
                    },
                    {
                        "id": "c2",
                        "question": "What is the golden ordering rule that holds true for every node in a BST?",
                        "options": ["Left Child < Node < Right Child", "Right Child < Node < Left Child", "All nodes must be even numbers"],
                        "correct_answer": 0,
                        "explanation": "Every left child must be smaller than its parent, and every right child must be greater."
                    }
                ]
            }
        elif "api" in lower_topic or "http" in lower_topic or "rest" in lower_topic:
            return {
                "topic": "HTTP APIs",
                "big_picture": {
                    "one_sentence": "An HTTP API is a digital messenger that lets different applications talk to each other over the web using standard rules.",
                    "analogy": "Like a restaurant waiter: you (the client) give your order from a menu (HTTP request), the waiter carries it to the kitchen (server), and brings back your meal (HTTP response).",
                    "why_it_matters": "It enables apps (like weather widgets, mobile banking, and Uber) to fetch live data from remote servers securely and seamlessly.",
                    "mental_model": "Client sends Request (Method + Endpoint) → Server returns Response (Status Code + Data)."
                },
                "concepts": [
                    {
                        "title": "Endpoints (URLs)",
                        "simple_explanation": "The specific web addresses where a server listens for incoming requests.",
                        "example": "Visiting https://api.weather.com/v1/forecast to get weather data.",
                        "quick_check": {
                            "question": "What is an API endpoint?",
                            "options": ["A specific URL address where resources can be requested", "The computer monitor screen", "A Wi-Fi password"],
                            "correct_answer": 0,
                            "explanation": "Endpoints are the specific URLs exposed by a server to receive requests."
                        }
                    },
                    {
                        "title": "HTTP Methods (Verbs)",
                        "simple_explanation": "Standard action words that indicate what you want to do: GET (read), POST (create), PUT (update), DELETE (remove).",
                        "example": "Using GET to view profile photos or POST to upload a new post.",
                        "quick_check": {
                            "question": "Which HTTP method is typically used to retrieve data without modifying anything?",
                            "options": ["GET", "POST", "DELETE"],
                            "correct_answer": 0,
                            "explanation": "GET requests are used to safely retrieve and view information."
                        }
                    },
                    {
                        "title": "Status Codes & JSON Payloads",
                        "simple_explanation": "3-digit codes telling you the outcome (200 OK, 404 Not Found, 500 Error) accompanied by structured JSON data.",
                        "example": "200 OK with {\"temp\": 72, \"city\": \"San Francisco\"}.",
                        "quick_check": {
                            "question": "What does a 200 HTTP status code mean?",
                            "options": ["Success / OK", "Page Not Found", "Server Crashed"],
                            "correct_answer": 0,
                            "explanation": "200 means the server successfully processed the request."
                        }
                    }
                ],
                "interactive_example": {
                    "title": "Ordering Coffee via an HTTP API",
                    "steps": [
                        {
                            "step_number": 1,
                            "action": "Client Sends POST /orders",
                            "description": "Your mobile app sends a request with body: {\"drink\": \"Latte\", \"size\": \"Large\"}.",
                            "visual_state": "Client ===[ POST /orders ]===> Server"
                        },
                        {
                            "step_number": 2,
                            "action": "Server Processes & Prepares Order",
                            "description": "The backend server verifies the payment and queues the coffee order in its database.",
                            "visual_state": "Server: Processing Payment & Order #104"
                        },
                        {
                            "step_number": 3,
                            "action": "Server Returns 201 Created Response",
                            "description": "Server sends back HTTP 201 with payload: {\"order_id\": 104, \"status\": \"Brewing\"}.",
                            "visual_state": "Client <===[ 201 Created JSON ]=== Server"
                        }
                    ]
                },
                "mini_challenges": [
                    {
                        "id": "c1",
                        "question": "If a user attempts to fetch a user profile that does not exist, what HTTP status code should the server return?",
                        "options": ["200 OK", "404 Not Found", "500 Internal Error"],
                        "correct_answer": 1,
                        "explanation": "404 Not Found indicates that the requested resource could not be located on the server."
                    },
                    {
                        "id": "c2",
                        "question": "Why is JSON widely used as the data format for modern HTTP APIs?",
                        "options": ["It is lightweight, text-based, and easily read by humans and machines", "It only works on Windows", "It is encrypted by default"],
                        "correct_answer": 0,
                        "explanation": "JSON is universally supported, lightweight, and easy to parse across programming languages."
                    }
                ]
            }
        elif "photosynthesis" in lower_topic:
            return {
                "topic": "Photosynthesis",
                "big_picture": {
                    "one_sentence": "Photosynthesis is nature's solar-powered kitchen where plants convert sunlight, water, and carbon dioxide into food and oxygen.",
                    "analogy": "Like a solar bakery inside plant leaves that mixes water and air as ingredients and bakes sugar using sunlight as the oven's power.",
                    "why_it_matters": "It creates almost all the oxygen we breathe and forms the biological energy foundation for nearly all life on Earth.",
                    "mental_model": "Inputs (Sunlight + H2O + CO2) → Chloroplasts → Outputs (Glucose + Oxygen)."
                },
                "concepts": [
                    {
                        "title": "Raw Inputs",
                        "simple_explanation": "Plants take in sunlight via leaves, water (H2O) via roots, and carbon dioxide (CO2) from the air.",
                        "example": "Roots sucking up moisture from soil while stomata pores absorb air.",
                        "quick_check": {
                            "question": "Which of these are the primary raw inputs required for photosynthesis?",
                            "options": ["Sunlight, Water, and Carbon Dioxide", "Oxygen and Glucose", "Soil minerals only"],
                            "correct_answer": 0,
                            "explanation": "Plants require sunlight energy, water, and carbon dioxide to perform photosynthesis."
                        }
                    },
                    {
                        "title": "Chloroplasts & Chlorophyll",
                        "simple_explanation": "Specialized green cell structures containing chlorophyll pigments that capture light photons.",
                        "example": "Chlorophyll absorbs red and blue light while reflecting green light (making leaves look green).",
                        "quick_check": {
                            "question": "What is the green pigment responsible for trapping solar energy in plant cells?",
                            "options": ["Chlorophyll", "Hemoglobin", "Melanin"],
                            "correct_answer": 0,
                            "explanation": "Chlorophyll is the green pigment inside chloroplasts that absorbs sunlight."
                        }
                    },
                    {
                        "title": "Outputs: Glucose & Oxygen",
                        "simple_explanation": "The chemical reaction creates glucose (sugar for plant growth/energy) and releases oxygen (O2) into the atmosphere.",
                        "example": "Forests producing clean oxygen during daylight hours while trees grow bigger trunks.",
                        "quick_check": {
                            "question": "What gas is released as a vital byproduct during photosynthesis?",
                            "options": ["Oxygen (O2)", "Carbon Monoxide", "Nitrogen"],
                            "correct_answer": 0,
                            "explanation": "Oxygen is produced and released into the atmosphere as water molecules are split."
                        }
                    }
                ],
                "interactive_example": {
                    "title": "Solar Energy Transformation Cycle",
                    "steps": [
                        {
                            "step_number": 1,
                            "action": "Absorb Light & Water",
                            "description": "Chloroplasts trap solar photons while root systems draw water up into the leaf cells.",
                            "visual_state": "Sunlight + H2O ──> [ Chloroplast ]"
                        },
                        {
                            "step_number": 2,
                            "action": "Split Water & Capture CO2",
                            "description": "Water molecules split (releasing O2 gas) and CO2 from the air enters through stomata.",
                            "visual_state": "[ Light Reaction ] ──> O2 Released"
                        },
                        {
                            "step_number": 3,
                            "action": "Synthesize Glucose Sugar",
                            "description": "Chemical energy is bonded into glucose (C6H12O6) molecules to nourish the plant.",
                            "visual_state": "[ Calvin Cycle ] ──> Glucose Energy"
                        }
                    ]
                },
                "mini_challenges": [
                    {
                        "id": "c1",
                        "question": "Why do plant leaves typically appear green to human eyes?",
                        "options": ["Chlorophyll reflects green light while absorbing blue and red", "Plants absorb only green light", "Leaves contain no pigments"],
                        "correct_answer": 0,
                        "explanation": "Chlorophyll absorbs blue and red wavelengths for energy and reflects green light back to our eyes."
                    },
                    {
                        "id": "c2",
                        "question": "What is the primary sugar product that plants use for their own growth and cellular energy?",
                        "options": ["Glucose", "Sucralose", "Lactose"],
                        "correct_answer": 0,
                        "explanation": "Glucose is the simple sugar synthesized by plants to fuel their cellular processes."
                    }
                ]
            }
        else:
            # Generic topic mission generator
            return {
                "topic": topic,
                "big_picture": {
                    "one_sentence": f"{topic} is a structured concept designed to solve specific problems clearly and effectively.",
                    "analogy": f"Think of {topic} like a well-crafted toolkit where each tool serves a precise, predictable purpose.",
                    "why_it_matters": f"Mastering {topic} gives you the ability to understand underlying systems and communicate ideas with clarity.",
                    "mental_model": f"Follow the core rules and progressive flow of {topic}."
                },
                "concepts": [
                    {
                        "title": f"Foundation of {topic}",
                        "simple_explanation": f"The primary starting principle that defines how {topic} begins.",
                        "example": f"Basic starting scenario of {topic}.",
                        "quick_check": {
                            "question": f"What is the main purpose of {topic}?",
                            "options": ["To provide structured, reliable outcomes", "To create unnecessary confusion", "None of the above"],
                            "correct_answer": 0,
                            "explanation": f"{topic} provides a structured and reliable approach."
                        }
                    },
                    {
                        "title": f"Core Mechanism",
                        "simple_explanation": f"How components inside {topic} interact with one another.",
                        "example": f"Applying the primary mechanism of {topic}.",
                        "quick_check": {
                            "question": f"How do the parts of {topic} work together?",
                            "options": ["According to defined rules", "Completely at random", "They do not interact"],
                            "correct_answer": 0,
                            "explanation": f"The parts operate predictably following established rules."
                        }
                    },
                    {
                        "title": f"Practical Application",
                        "simple_explanation": f"Where and why {topic} is applied in practical scenarios.",
                        "example": f"Real-world case study utilizing {topic}.",
                        "quick_check": {
                            "question": f"Why is {topic} used in real-world scenarios?",
                            "options": ["To solve practical problems efficiently", "Only for historical curiosity", "It has no practical use"],
                            "correct_answer": 0,
                            "explanation": f"{topic} solves practical challenges in its domain."
                        }
                    }
                ],
                "interactive_example": {
                    "title": f"Applying {topic} Step-by-Step",
                    "steps": [
                        {
                            "step_number": 1,
                            "action": "Set Initial Parameters",
                            "description": f"Define the inputs and context for {topic}.",
                            "visual_state": "[ Initial Input Setup ]"
                        },
                        {
                            "step_number": 2,
                            "action": "Execute Process",
                            "description": f"Apply the foundational rules of {topic}.",
                            "visual_state": "[ Process Execution ]"
                        },
                        {
                            "step_number": 3,
                            "action": "Review Outcome",
                            "description": f"Verify the expected output and benefits produced by {topic}.",
                            "visual_state": "[ Verified Result ]"
                        }
                    ]
                },
                "mini_challenges": [
                    {
                        "id": "c1",
                        "question": f"What is the key takeaway when learning {topic}?",
                        "options": ["Understanding the core rules and rationale", "Memorizing without understanding", "Ignoring how parts interact"],
                        "correct_answer": 0,
                        "explanation": f"Focusing on the core rules and purpose is key to mastery."
                    },
                    {
                        "id": "c2",
                        "question": f"How can you best demonstrate understanding of {topic}?",
                        "options": ["Explaining it simply in your own words with an example", "Repeating buzzwords without context", "Reading silently"],
                        "correct_answer": 0,
                        "explanation": "Active teach-back with real examples is the gold standard for true mastery."
                    }
                ]
            }

    def _fallback_evaluation(
        self,
        topic: str,
        learning_content: Dict[str, Any],
        student_explanation: str,
        challenge_score: Dict[str, Any] = None,
        previous_score: int = None,
    ) -> Dict[str, Any]:
        """
        Deterministic, intelligent rubric evaluation of student explanation against concepts,
        topic relevance, clarity, and mini-challenge performance.
        Accurately awards 0% for off-topic, nonsensical, or spam submissions.
        """
        explanation = student_explanation.lower().strip()
        concepts = learning_content.get("concepts", [])
        big_picture = learning_content.get("big_picture", {})
        
        # 1. Extract Topic & Concept Keywords (excluding stop words)
        stop_words = {
            "the", "and", "for", "with", "from", "that", "this", "what", "which", 
            "your", "into", "their", "they", "will", "when", "some", "have", "make", 
            "about", "more", "like", "such", "than", "each", "were", "been", "there",
            "them", "then", "just", "also", "very", "much", "many", "these", "those"
        }

        def clean_keywords(text: str) -> set:
            words = [re.sub(r'[^a-z0-9]', '', w.lower()) for w in text.split()]
            return {w for w in words if len(w) >= 3 and w not in stop_words}

        topic_kws = clean_keywords(topic)
        bp_kws = clean_keywords(big_picture.get("one_sentence", "") + " " + big_picture.get("mental_model", ""))
        all_domain_kws = topic_kws.union(bp_kws)

        # 2. Check Concept Matching & Coverage
        matched_concepts = []
        missing_concepts = []

        for c in concepts:
            title = c.get("title", "")
            c_kws = clean_keywords(title + " " + c.get("simple_explanation", ""))
            all_domain_kws.update(c_kws)
            
            title_kws = clean_keywords(title)
            # Concept is matched if title keywords or >=2 concept explanation keywords appear in explanation
            if any(tkw in explanation for tkw in title_kws if len(tkw) >= 3):
                matched_concepts.append(title)
            elif sum(1 for ckw in c_kws if ckw in explanation) >= 2:
                matched_concepts.append(title)
            else:
                missing_concepts.append(title)

        # 3. Detect Off-Topic / Gibberish / Nonsense Submissions
        words_in_explanation = [re.sub(r'[^a-z0-9]', '', w) for w in explanation.split()]
        words_in_explanation = [w for w in words_in_explanation if len(w) > 0]
        unique_words = set(words_in_explanation)

        # Count how many domain-specific keywords were used
        matched_domain_kws = [kw for kw in all_domain_kws if kw in explanation]
        is_repetitive = len(words_in_explanation) > 12 and (len(unique_words) / len(words_in_explanation)) < 0.35
        is_off_topic = len(matched_domain_kws) < 1 and len(matched_concepts) == 0

        # IF OFF-TOPIC OR GIBBERISH: Give 0% across rubric
        if is_off_topic or is_repetitive:
            accuracy = 0
            completeness = 0
            clarity = 0
            app_score = 0
            overall_score = 0
            mastery_level = "Keep Exploring"

            return {
                "overall_score": overall_score,
                "mastery_level": mastery_level,
                "scores": {
                    "concept_accuracy": accuracy,
                    "completeness": completeness,
                    "clarity": clarity,
                    "application": app_score,
                },
                "strengths": [
                    f"Submission received, but no key concepts related to {topic} were detected in the text."
                ],
                "missing_concepts": [c.get("title", f"Concept {i+1}") for i, c in enumerate(concepts)],
                "next_focus": [
                    f"Review the {topic} building blocks above and explain how the core mechanism works step-by-step."
                ],
                "encouragement": f"Your explanation does not seem related to {topic}. Try reviewing the key ideas above and explain the concept in your own words!",
                "xp_earned": 5,
            }

        # 4. IF ON-TOPIC: Calculate Accurate Proportional Rubric Scores
        has_example = any(ex_term in explanation for ex_term in [
            "for example", "e.g.", "like", "instance", "analogy", "such as", 
            "imagine", "suppose", "think of", "consider", "kitchen", "library", "waiter", "cart"
        ])
        
        coverage_ratio = len(matched_concepts) / max(1, len(concepts))
        
        # Concept Accuracy: 0 - 40 points
        accuracy = int(round(coverage_ratio * 34))
        if len(matched_domain_kws) >= 4:
            accuracy += 6
        accuracy = self._clamp_int(accuracy, 5, 40)

        # Completeness: 0 - 30 points
        completeness = int(round(coverage_ratio * 30))
        completeness = self._clamp_int(completeness, 0, 30)

        # Clarity: 0 - 20 points
        word_count = len(words_in_explanation)
        clarity = 8
        if word_count >= 20:
            clarity += 5
        if word_count >= 40:
            clarity += 4
        if any(conn in explanation for conn in ["because", "therefore", "meaning", "when", "then", "which means", "first", "finally"]):
            clarity += 3
        clarity = self._clamp_int(clarity, 5, 20)

        # Application / Example: 0 - 10 points
        app_score = 9 if has_example else 2
        app_score = self._clamp_int(app_score, 0, 10)

        overall_score = accuracy + completeness + clarity + app_score
        overall_score = self._clamp_int(overall_score, 0, 100)

        # Mastery Tier
        if overall_score >= 90:
            mastery_level = "Concept Master"
        elif overall_score >= 75:
            mastery_level = "Strong Understanding"
        elif overall_score >= 50:
            mastery_level = "Getting There"
        else:
            mastery_level = "Keep Exploring"

        strengths = []
        if matched_concepts:
            strengths.append(f"Correctly explained key concepts: {', '.join(matched_concepts[:2])}.")
        if has_example:
            strengths.append("Included a helpful analogy or practical example to illustrate the mechanism.")
        if word_count >= 25:
            strengths.append("Structured the explanation in a clear, beginner-friendly manner.")
        if not strengths:
            strengths.append(f"Showed foundational awareness of {topic}.")

        encouragement = (
            f"🎉 Fantastic job! You demonstrated {mastery_level.lower()} of {topic}."
            if overall_score >= 75
            else f"🌱 Good progress on {topic}! Reviewing the missing areas below will help you reach full mastery."
        )

        next_focus = []
        if missing_concepts:
            next_focus.append(f"Elaborate on {missing_concepts[0]} and how it connects to the core rule.")
        if not has_example:
            next_focus.append("Add a concrete real-world analogy or step-by-step example.")
        if not next_focus:
            next_focus.append("Practice explaining edge cases and real-world system applications.")

        xp_earned = 35
        if overall_score >= 75:
            xp_earned += 15
        if previous_score is not None and overall_score > previous_score:
            xp_earned += 20

        return {
            "overall_score": overall_score,
            "mastery_level": mastery_level,
            "scores": {
                "concept_accuracy": accuracy,
                "completeness": completeness,
                "clarity": clarity,
                "application": app_score,
            },
            "strengths": strengths,
            "missing_concepts": missing_concepts,
            "next_focus": next_focus,
            "encouragement": encouragement,
            "xp_earned": xp_earned,
        }


# Singleton service instance
ai_service = AIService()
