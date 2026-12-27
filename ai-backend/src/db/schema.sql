-- =========================================================
-- AI HireMate Database Schema (PostgreSQL 18+)
-- Company-Specific Multi-Round Hiring Simulator Platform
-- =========================================================

DROP TABLE IF EXISTS candidate_skill_profiles CASCADE;
DROP TABLE IF EXISTS round_submissions CASCADE;
DROP TABLE IF EXISTS simulation_sessions CASCADE;
DROP TABLE IF EXISTS simulation_rounds CASCADE;
DROP TABLE IF EXISTS job_roles CASCADE;
DROP TABLE IF EXISTS companies CASCADE;
DROP TABLE IF EXISTS question_bank CASCADE;
DROP TABLE IF EXISTS gd_topics CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- 1. Users Table
CREATE TABLE users (
    id VARCHAR(64) PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    college VARCHAR(255),
    degree VARCHAR(255) DEFAULT 'B.Tech / B.E.',
    graduation_year VARCHAR(10) DEFAULT '2026',
    technical_skills JSONB DEFAULT '[]',
    target_companies JSONB DEFAULT '[]',
    target_roles JSONB DEFAULT '[]',
    preparation_goals TEXT,
    resume_data JSONB DEFAULT '{}',
    role VARCHAR(50) DEFAULT 'student', -- 'student' | 'admin'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Companies Table
CREATE TABLE companies (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    logo_url TEXT,
    industry VARCHAR(100) DEFAULT 'Technology / Software Services',
    description TEXT,
    hiring_pattern_summary TEXT,
    difficulty_level VARCHAR(50) DEFAULT 'Moderate', -- 'Easy', 'Moderate', 'Challenging', 'High Difficulty'
    tags JSONB DEFAULT '[]',
    disclaimer TEXT DEFAULT 'Simulated recruitment pattern modeled after publicly available placement archives and recruitment patterns. Not officially affiliated with or endorsed by the company.',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Job Roles Table
CREATE TABLE job_roles (
    id VARCHAR(64) PRIMARY KEY,
    company_id VARCHAR(64) NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL,
    experience_level VARCHAR(100) DEFAULT 'Freshers / 0-1 Years',
    description TEXT,
    eligibility_criteria JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Simulation Rounds Table
CREATE TABLE simulation_rounds (
    id VARCHAR(64) PRIMARY KEY,
    role_id VARCHAR(64) NOT NULL REFERENCES job_roles(id) ON DELETE CASCADE,
    round_number INT NOT NULL,
    round_type VARCHAR(50) NOT NULL, -- 'oa', 'coding', 'gd', 'technical', 'hr'
    title VARCHAR(255) NOT NULL,
    description TEXT,
    time_limit_minutes INT DEFAULT 30,
    passing_percentage INT DEFAULT 60,
    round_config JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Simulation Sessions Table
CREATE TABLE simulation_sessions (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role_id VARCHAR(64) NOT NULL REFERENCES job_roles(id) ON DELETE CASCADE,
    status VARCHAR(50) DEFAULT 'in_progress', -- 'in_progress', 'completed', 'abandoned'
    current_round_index INT DEFAULT 0,
    overall_readiness_score NUMERIC(5,2),
    round_scores JSONB DEFAULT '{}', -- e.g. {"oa": 78, "coding": 85, "gd": 70, "technical": 72, "hr": 80}
    skill_breakdown JSONB DEFAULT '{}', -- radar dimensions
    summary_strengths JSONB DEFAULT '[]',
    summary_weaknesses JSONB DEFAULT '[]',
    skill_gaps JSONB DEFAULT '[]',
    preparation_plan JSONB DEFAULT '{}',
    resume_data JSONB DEFAULT '{}',
    resume_questions JSONB DEFAULT '[]',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP WITH TIME ZONE
);

-- 6. Round Submissions Table
CREATE TABLE round_submissions (
    id VARCHAR(64) PRIMARY KEY,
    session_id VARCHAR(64) NOT NULL REFERENCES simulation_sessions(id) ON DELETE CASCADE,
    round_id VARCHAR(64) NOT NULL REFERENCES simulation_rounds(id) ON DELETE CASCADE,
    round_type VARCHAR(50) NOT NULL,
    score_percentage NUMERIC(5,2) DEFAULT 0,
    status VARCHAR(50) DEFAULT 'completed', -- 'passed', 'needs_improvement', 'completed'
    raw_responses JSONB DEFAULT '{}',
    ai_feedback JSONB DEFAULT '{}',
    metrics JSONB DEFAULT '{}',
    submitted_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 7. Candidate Skill Profiles Table
CREATE TABLE candidate_skill_profiles (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    session_id VARCHAR(64) NOT NULL REFERENCES simulation_sessions(id) ON DELETE CASCADE,
    category VARCHAR(100) NOT NULL,
    skill_name VARCHAR(100) NOT NULL,
    score NUMERIC(5,2) NOT NULL,
    proficiency_level VARCHAR(50) DEFAULT 'Proficient',
    recorded_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 8. Question Bank Table
CREATE TABLE question_bank (
    id VARCHAR(64) PRIMARY KEY,
    round_type VARCHAR(50) NOT NULL, -- 'oa', 'coding', 'gd', 'technical', 'hr'
    company_tag VARCHAR(100),
    topic VARCHAR(100),
    difficulty VARCHAR(50) DEFAULT 'medium',
    question_text TEXT NOT NULL,
    options JSONB,
    correct_answer TEXT,
    explanation TEXT,
    starter_code JSONB,
    test_cases JSONB,
    rubric JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 9. Group Discussion Topics Table
CREATE TABLE gd_topics (
    id VARCHAR(64) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    industry VARCHAR(100) DEFAULT 'Technology & Business',
    context_brief TEXT NOT NULL,
    key_talking_points JSONB DEFAULT '[]',
    ai_peer_opinions JSONB DEFAULT '[]',
    difficulty VARCHAR(50) DEFAULT 'medium',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 10. Platform Candidate Feedbacks Table
CREATE TABLE feedbacks (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) REFERENCES users(id) ON DELETE SET NULL,
    user_name VARCHAR(255),
    user_email VARCHAR(255),
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    category VARCHAR(100) DEFAULT 'General Experience',
    message TEXT NOT NULL,
    metadata JSONB DEFAULT '{}',
    status VARCHAR(50) DEFAULT 'new',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indices
CREATE INDEX idx_companies_slug ON companies(slug);
CREATE INDEX idx_job_roles_company ON job_roles(company_id);
CREATE INDEX idx_sim_rounds_role ON simulation_rounds(role_id);
CREATE INDEX idx_sim_sessions_user ON simulation_sessions(user_id);
CREATE INDEX idx_round_submissions_session ON round_submissions(session_id);
CREATE INDEX idx_question_bank_type_company ON question_bank(round_type, company_tag);
CREATE INDEX idx_feedbacks_created_at ON feedbacks(created_at DESC);
