# AI HireMate — Backend API Service (Node.js & Express)

The core backend orchestrator for **AI HireMate**, an AI-powered company recruitment simulator.

This service powers user authentication, company recruitment funnels, PostgreSQL persistence, candidate attempt tracking, multi-language code compiler sandboxing, resume extraction, and feedback management.

## 🚀 Core Features

- **Authentication & Roles**: JWT-based authentication with bcrypt password hashing, student profiles, and executive admin portal access.
- **Company Recruitment Pipelines**: Manage companies, target roles, and 5-stage simulated rounds (Online Assessment, Coding, GD, Technical Interview, and HR).
- **Real Multi-Language Compilers**: Secure subprocess execution harness supporting **C++ (g++)**, **C (gcc)**, **Java (javac)**, **Python**, and **Node.js** with test case evaluation and asymptotic complexity analysis.
- **Resume Extraction & Dynamic Questioning**: PDF and raw text resume parser extracting projects and tech skills to dynamically synthesize tailored Technical & HR interview questions.
- **Adaptive Multi-Round Tracking**: State management for user simulation sessions, question exclusion algorithms across attempts (0% repetition), and readiness score calculations.
- **Platform Feedback System**: Public and authenticated feedback endpoint persisting reviews and ratings to PostgreSQL with admin moderation APIs.

## 🛠️ Tech Stack

- **Runtime**: Node.js (ES Modules)
- **Framework**: Express.js
- **Database**: PostgreSQL with connection pooling (`pg`)
- **PDF Extraction**: `pdf-parse`
- **Security**: JWT, bcryptjs, CORS
- **Process Orchestration**: Child Process isolation for compiler execution

## 📁 Project Architecture

```
server/
├── src/
│   ├── config/          # PostgreSQL connection & environment resolution
│   ├── controllers/     # Auth, Company, Simulation, Admin, Feedback controllers
│   ├── db/              # SQL Schema, migrations, and comprehensive seed data
│   ├── middleware/      # JWT authentication and admin authorization guards
│   ├── routes/          # Express route definitions
│   ├── services/        # Real compiler sandboxes, AI client, and resume extraction
│   └── server.js        # Server entrypoint and API routing
├── scripts/             # Database seeding and migration utilities
├── .env.example         # Environment template
└── package.json
```

## ⚡ Getting Started

### Prerequisites

- Node.js (v18+)
- PostgreSQL 14+ installed and running
- Standard compilers installed for the coding round (optional, will fall back if missing):
  - `g++` (MinGW / GCC) for C++
  - `javac` and `java` for Java
  - `python` for Python 3

### 1. Environment Setup

Copy `.env.example` to `.env` and fill in your PostgreSQL credentials:

```bash
cp .env.example .env
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Database Migration & Seeding

Run the migration script to initialize PostgreSQL tables, seed demo users, companies, and comprehensive question banks:

```bash
npm run migrate
```

### 4. Start the Server

```bash
# Development mode
npm run dev

# Or standard start
npm start
```

The server will be running on `http://localhost:5000`.
Health check: `http://localhost:5000/health`.

---
*Developed for AI HireMate platform recruitment simulation.*
