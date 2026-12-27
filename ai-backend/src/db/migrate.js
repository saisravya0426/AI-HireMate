import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';
import { pool, query } from '../config/db.js';
import { seedCompanies, seedQuestions, seedGDTopics } from './seedData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function runMigration() {
  console.log('[Migration] Starting AI HireMate database migration on PostgreSQL...');

  try {
    // 1. Read and run schema.sql
    const schemaPath = path.join(__dirname, 'schema.sql');
    const schemaSql = fs.readFileSync(schemaPath, 'utf8');
    await query(schemaSql);
    console.log('[Migration] Tables created successfully.');

    // 2. Seed Default Users (Demo Student and Admin)
    const salt = await bcrypt.genSalt(10);
    const studentHash = await bcrypt.hash('Password@123', salt);
    const adminHash = await bcrypt.hash('Admin@123', salt);

    await query(
      `INSERT INTO users (id, full_name, email, password_hash, college, degree, graduation_year, technical_skills, target_companies, target_roles, preparation_goals, role)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
       ON CONFLICT (email) DO NOTHING`,
      [
        'usr-demo-student-001',
        'Jane Doe',
        'demo@hiremate.ai',
        studentHash,
        'National Institute of Technology',
        'B.Tech in Computer Science & Engineering',
        '2026',
        JSON.stringify(['Data Structures & Algorithms', 'Python', 'React', 'PostgreSQL', 'Operating Systems', 'System Design']),
        JSON.stringify(['Amazon', 'Google', 'TCS', 'Microsoft']),
        JSON.stringify(['Software Development Engineer', 'Software Engineer']),
        'Targeting SDE-1 placement offer in 2026 placement drives with >85% interview readiness score.',
        'student'
      ]
    );

    await query(
      `INSERT INTO users (id, full_name, email, password_hash, college, role)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (email) DO NOTHING`,
      [
        'usr-admin-001',
        'HireMate Administrator',
        'admin@hiremate.ai',
        adminHash,
        'Executive Portal',
        'admin'
      ]
    );
    console.log('[Migration] Demo users created: demo@hiremate.ai and admin@hiremate.ai');

    // 3. Seed Companies, Job Roles, and Simulation Rounds
    for (const comp of seedCompanies) {
      await query(
        `INSERT INTO companies (id, name, slug, logo_url, industry, description, hiring_pattern_summary, difficulty_level, tags)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
         ON CONFLICT (slug) DO UPDATE SET
           name = EXCLUDED.name,
           logo_url = EXCLUDED.logo_url,
           industry = EXCLUDED.industry,
           description = EXCLUDED.description,
           hiring_pattern_summary = EXCLUDED.hiring_pattern_summary,
           difficulty_level = EXCLUDED.difficulty_level,
           tags = EXCLUDED.tags`,
        [
          comp.id,
          comp.name,
          comp.slug,
          comp.logo_url,
          comp.industry,
          comp.description,
          comp.hiring_pattern_summary,
          comp.difficulty_level,
          JSON.stringify(comp.tags || [])
        ]
      );

      for (const role of comp.roles) {
        await query(
          `INSERT INTO job_roles (id, company_id, title, slug, experience_level, description, eligibility_criteria)
           VALUES ($1, $2, $3, $4, $5, $6, $7)
           ON CONFLICT (id) DO NOTHING`,
          [
            role.id,
            comp.id,
            role.title,
            role.slug,
            role.experience_level,
            role.description,
            JSON.stringify(role.eligibility_criteria || {})
          ]
        );

        for (const rnd of role.rounds) {
          await query(
            `INSERT INTO simulation_rounds (id, role_id, round_number, round_type, title, description, time_limit_minutes, passing_percentage, round_config)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
             ON CONFLICT (id) DO NOTHING`,
            [
              rnd.id,
              role.id,
              rnd.round_number,
              rnd.round_type,
              rnd.title,
              rnd.description,
              rnd.time_limit_minutes,
              rnd.passing_percentage,
              JSON.stringify(rnd.round_config || {})
            ]
          );
        }
      }
    }
    console.log(`[Migration] Seeded ${seedCompanies.length} companies with roles and 5-round simulation pipelines.`);

    // 4. Seed Questions
    for (const q of seedQuestions) {
      await query(
        `INSERT INTO question_bank (id, round_type, company_tag, topic, difficulty, question_text, options, correct_answer, explanation, starter_code, test_cases, rubric)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
         ON CONFLICT (id) DO NOTHING`,
        [
          q.id,
          q.round_type,
          q.company_tag,
          q.topic,
          q.difficulty,
          q.question_text,
          q.options ? JSON.stringify(q.options) : null,
          q.correct_answer || null,
          q.explanation || null,
          q.starter_code ? JSON.stringify(q.starter_code) : null,
          q.test_cases ? JSON.stringify(q.test_cases) : null,
          q.rubric ? JSON.stringify(q.rubric) : null
        ]
      );
    }
    console.log(`[Migration] Seeded ${seedQuestions.length} questions across OA, Coding, Technical, and HR rounds.`);

    // 5. Seed GD Topics
    for (const topic of seedGDTopics) {
      await query(
        `INSERT INTO gd_topics (id, title, industry, context_brief, key_talking_points, ai_peer_opinions, difficulty)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         ON CONFLICT (id) DO NOTHING`,
        [
          topic.id,
          topic.title,
          topic.industry,
          topic.context_brief,
          JSON.stringify(topic.key_talking_points),
          JSON.stringify(topic.ai_peer_opinions),
          topic.difficulty
        ]
      );
    }
    console.log(`[Migration] Seeded ${seedGDTopics.length} Group Discussion topics with AI peer personas.`);

    // 6. Seed a sample completed simulation session for demo student to enable instant history & analysis viewing!
    const sampleSessionId = 'sim-sample-demo-001';
    await query(
      `INSERT INTO simulation_sessions (
         id, user_id, role_id, status, current_round_index,
         overall_readiness_score, round_scores, skill_breakdown,
         summary_strengths, summary_weaknesses, skill_gaps, preparation_plan, completed_at
       ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, CURRENT_TIMESTAMP)
       ON CONFLICT (id) DO NOTHING`,
      [
        sampleSessionId,
        'usr-demo-student-001',
        'role-amazon-sde-001',
        'completed',
        5,
        82.5,
        JSON.stringify({
          oa: 78,
          coding: 85,
          gd: 72,
          technical: 82,
          hr: 86
        }),
        JSON.stringify({
          problem_solving: 85,
          programming: 88,
          technical_knowledge: 80,
          communication: 74,
          reasoning: 79,
          behavioral_skills: 86
        }),
        JSON.stringify([
          'Strong algorithmic optimization in two-pointer and hash-map patterns (O(N) runtime)',
          'Clear structured behavioral responses adhering to the STAR method',
          'Good foundational knowledge of ACID properties and database transactions'
        ]),
        JSON.stringify([
          'In Group Discussion, engage more proactively with counter-arguments from peers',
          'Deepen verbal explanation of distributed consensus algorithms and B-Tree index selectivity',
          'Improve edge-case coverage on null/empty inputs before final code submission'
        ]),
        JSON.stringify([
          { topic: 'Dynamic Programming & Memoization', priority: 'High', round: 'Coding', current_score: 65, target_score: 85 },
          { topic: 'Group Discussion Verbal Interventions', priority: 'Medium', round: 'GD', current_score: 72, target_score: 80 },
          { topic: 'B-Tree Database Index Selectivity', priority: 'Medium', round: 'Technical', current_score: 70, target_score: 85 },
          { topic: 'Quantitative Speed on Time & Work', priority: 'Low', round: 'OA', current_score: 75, target_score: 85 }
        ]),
        JSON.stringify({
          duration_days: 14,
          milestones: [
            { day: 'Days 1-3', focus: 'DSA: Sliding Window & Interval Merging', tasks: ['Solve 6 LeetCode medium questions', 'Review time complexity bottlenecks'] },
            { day: 'Days 4-7', focus: 'Core Systems: OS Concurrency & Deadlocks', tasks: ['Review Mutex vs Semaphore race conditions', 'Practice answering aloud in 90 seconds'] },
            { day: 'Days 8-10', focus: 'Database Normalization & Indexing', tasks: ['Compare B-Tree vs Hash indices in PostgreSQL', 'Draft 3 project architecture narratives'] },
            { day: 'Days 11-14', focus: 'Full Mock Simulations & STAR Polish', tasks: ['Re-attempt Amazon SDE full mock interview', 'Refine STAR metrics with quantified results'] }
          ]
        })
      ]
    );

    console.log('[Migration] Database migration completed successfully!');
  } catch (error) {
    console.error('[Migration Error]:', error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

runMigration();
