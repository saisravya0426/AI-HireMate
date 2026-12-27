# AI Dynamic Questions & Evaluation Microservice (FastAPI & Python NLP)

The dedicated AI & NLP microservice powering **AI HireMate**, responsible for semantic answer evaluation, adaptive follow-up questioning, Group Discussion NLP rubric scoring, and resume-driven technical & HR interview question generation.

## 🧠 Capabilities & AI Features

- **Semantic Answer Evaluation**:
  - Compares candidate technical explanations against golden reference answers and conceptual rubrics.
  - Combines cosine similarity, token coverage, and concept extraction to evaluate conceptual accuracy rather than superficial keyword matching.
- **Adaptive Technical Probing**:
  - Dynamically routes follow-up questions based on the candidate's prior responses.
  - Generates specialized technical probing for edge cases, concurrency hazards, memory hierarchies, and database scaling trade-offs.
- **Group Discussion (GD) Multi-Dimensional Scoring**:
  - Evaluates candidate debate arguments on 4 core dimensions:
    - **Relevance & Context Alignment**: Checks coverage of the core motion and peer perspectives.
    - **Structured Reasoning**: Identifies causal connectors (`trade-off`, `specifically`, `moreover`, `mitigation`).
    - **Communication Clarity & Depth**: Calibrates against realistic student benchmarks with non-punitive scaling.
    - **Collaborative Tone**: Rewards constructive peer defense and polite discourse.
- **HR & STAR Behavioral Analysis**:
  - Scans verbal responses for the 4 pillars of the **STAR framework** (**S**ituation, **T**ask, **A**ction, **R**esult).
  - Flags missing components and provides constructive framing advice.
- **Resume-Tailored Dynamic Question Generation**:
  - Works with project architectures and tech stacks (C++, Python, React, PostgreSQL, Docker, Redis, etc.) to formulate engineering lead-style interview questions.

## 🛠️ Tech Stack

- **Framework**: FastAPI (Asynchronous Python 3.10+)
- **Server**: Uvicorn (ASGI)
- **NLP & Embeddings**: Sentence Transformers, Scikit-Learn, NLTK
- **Validation**: Pydantic v2

## 📁 Repository Structure

```
ai-service/
├── app/
│   └── main.py              # FastAPI application, NLP evaluators, and API endpoints
├── requirements.txt         # Python dependencies
├── .gitignore               # Ignores .venv, cache, and env files
└── README.md
```

## ⚡ Getting Started

### 1. Prerequisites

- Python 3.10 or higher
- `pip` and virtual environment support

### 2. Create and Activate Virtual Environment

```bash
# On Linux / macOS
python3 -m venv .venv
source .venv/bin/activate

# On Windows (PowerShell)
python -m venv .venv
.venv\Scripts\Activate.ps1
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Run the Service

```bash
uvicorn app.main:app --reload --port 8000
```

The service will start at `http://127.0.0.1:8000`.
- Health Check: `GET http://127.0.0.1:8000/health`
- Interactive OpenAPI Docs: `http://127.0.0.1:8000/docs`

---
*Developed for AI HireMate intelligent recruitment simulation.*
