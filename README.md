# SmartFAQ – AI-Powered FAQ Chatbot

A CodeAlpha Artificial Intelligence Internship Task 2 project. SmartFAQ answers student questions by comparing them with a sample college FAQ dataset using **TF-IDF** and **cosine similarity**.

## Features
- Responsive chatbot interface
- 30 sample college and university FAQs
- Text cleaning and TF-IDF vectorization
- Cosine similarity matching
- Similarity threshold for unknown questions
- Suggested questions, chat clearing and timestamps
- Flask API and JSON FAQ dataset

## Requirements
- Python 3.9 or newer
- pip

## Run locally

1. Extract the project ZIP.
2. Open a terminal in the `SmartFAQ_CodeAlpha` folder.
3. Create and activate a virtual environment (recommended).

### Windows PowerShell
```powershell
py -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py
```

### macOS / Linux
```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

4. Open http://127.0.0.1:5000 in your browser.

## How the NLP matching works
1. The application lowercases text and removes punctuation.
2. `TfidfVectorizer` converts FAQ questions into numerical TF-IDF vectors.
3. A user's question is converted using the same fitted vectorizer.
4. Cosine similarity compares the query vector with every FAQ vector.
5. The answer for the highest-scoring FAQ is returned if the score meets the configured threshold (`0.18` in `app.py`).

This is a classical NLP similarity chatbot, not a generative LLM chatbot. The sample answers are illustrative and should be replaced with verified information for the institution where it will be used.

## Project structure
```text
SmartFAQ_CodeAlpha/
├── app.py
├── faqs.json
├── requirements.txt
├── README.md
├── templates/
│   └── index.html
└── static/
    ├── style.css
    └── script.js
```

## Important
- The FAQ dataset contains sample/general information, not official policies of a specific college.
- Replace the sample FAQ answers with verified institutional information before public deployment.
- Do not add API keys or passwords to GitHub. This version does not require an API key.
