from flask import Flask, render_template, request, jsonify
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import json
import re

app = Flask(__name__)

with open("faqs.json", "r", encoding="utf-8") as file:
    FAQS = json.load(file)

def clean_text(text):
    """Basic text cleaning shared by FAQ questions and user queries."""
    text = text.lower().strip()
    text = re.sub(r"[^a-z0-9\s]", " ", text)
    text = re.sub(r"\s+", " ", text)
    return text

faq_questions = [clean_text(item["question"]) for item in FAQS]
vectorizer = TfidfVectorizer(stop_words="english", ngram_range=(1, 2))
faq_matrix = vectorizer.fit_transform(faq_questions)

@app.route("/")
def home():
    return render_template("index.html", suggestions=[x["question"] for x in FAQS[:5]])

@app.route("/api/ask", methods=["POST"])
def ask():
    data = request.get_json(silent=True) or {}
    question = (data.get("question") or "").strip()

    if not question:
        return jsonify({"error": "Please enter a question."}), 400

    cleaned = clean_text(question)
    query_vector = vectorizer.transform([cleaned])
    scores = cosine_similarity(query_vector, faq_matrix).flatten()
    best_index = int(scores.argmax())
    score = float(scores[best_index])

    # Threshold prevents unrelated questions from receiving misleading answers.
    threshold = 0.18
    if score < threshold:
        return jsonify({
            "answer": "Sorry, I couldn't find a suitable answer. Please try asking another question or contact the college office.",
            "matched_question": None,
            "similarity": round(score, 3),
            "matched": False
        })

    return jsonify({
        "answer": FAQS[best_index]["answer"],
        "matched_question": FAQS[best_index]["question"],
        "similarity": round(score, 3),
        "matched": True
    })

if __name__ == "__main__":
    app.run(debug=True)
