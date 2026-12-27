import 'dotenv/config';
import { query } from '../src/config/db.js';
import {
  comprehensiveQuestions,
  comprehensiveCodingProblems,
  comprehensiveGDTopics,
  comprehensiveTechnicalQuestions,
  comprehensiveHRQuestions
} from '../src/db/comprehensiveQuestionBank.js';

async function seedComprehensive() {
  console.log('--- Seeding Comprehensive Multi-Round Question Bank ---');

  // 1. Seed OA Questions
  for (const q of comprehensiveQuestions) {
    await query(
      `INSERT INTO question_bank (id, round_type, company_tag, topic, difficulty, question_text, options, correct_answer, explanation)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       ON CONFLICT (id) DO UPDATE SET
         topic = EXCLUDED.topic,
         difficulty = EXCLUDED.difficulty,
         question_text = EXCLUDED.question_text,
         options = EXCLUDED.options,
         correct_answer = EXCLUDED.correct_answer,
         explanation = EXCLUDED.explanation`,
      [
        q.id,
        q.round_type,
        q.company_tag,
        q.topic,
        q.difficulty,
        q.question_text,
        JSON.stringify(q.options),
        q.correct_answer,
        q.explanation
      ]
    );
  }
  console.log(`✓ Seeded ${comprehensiveQuestions.length} OA Questions.`);

  // 2. Seed Coding Problems
  for (const c of comprehensiveCodingProblems) {
    await query(
      `INSERT INTO question_bank (id, round_type, company_tag, topic, difficulty, question_text, starter_code, test_cases, rubric)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       ON CONFLICT (id) DO UPDATE SET
         topic = EXCLUDED.topic,
         difficulty = EXCLUDED.difficulty,
         question_text = EXCLUDED.question_text,
         starter_code = EXCLUDED.starter_code,
         test_cases = EXCLUDED.test_cases,
         rubric = EXCLUDED.rubric`,
      [
        c.id,
        c.round_type,
        c.company_tag,
        c.topic,
        c.difficulty,
        c.question_text,
        JSON.stringify(c.starter_code),
        JSON.stringify(c.test_cases),
        JSON.stringify(c.rubric)
      ]
    );
  }
  console.log(`✓ Seeded ${comprehensiveCodingProblems.length} Coding Problems.`);

  // 3. Seed GD Topics
  for (const t of comprehensiveGDTopics) {
    await query(
      `INSERT INTO gd_topics (id, title, context_brief, key_talking_points, ai_peer_opinions, difficulty)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (id) DO UPDATE SET
         title = EXCLUDED.title,
         context_brief = EXCLUDED.context_brief,
         key_talking_points = EXCLUDED.key_talking_points,
         ai_peer_opinions = EXCLUDED.ai_peer_opinions,
         difficulty = EXCLUDED.difficulty`,
      [
        t.id,
        t.title,
        t.case_context,
        JSON.stringify(t.suggested_stipulations),
        JSON.stringify(t.peer_perspectives),
        'medium'
      ]
    );
  }
  console.log(`✓ Seeded ${comprehensiveGDTopics.length} GD Topics.`);

  // 4. Seed Technical Questions
  for (const t of comprehensiveTechnicalQuestions) {
    await query(
      `INSERT INTO question_bank (id, round_type, company_tag, topic, difficulty, question_text, rubric)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (id) DO UPDATE SET
         topic = EXCLUDED.topic,
         difficulty = EXCLUDED.difficulty,
         question_text = EXCLUDED.question_text,
         rubric = EXCLUDED.rubric`,
      [
        t.id,
        t.round_type,
        t.company_tag,
        t.topic,
        t.difficulty,
        t.question_text,
        JSON.stringify(t.rubric)
      ]
    );
  }
  console.log(`✓ Seeded ${comprehensiveTechnicalQuestions.length} Technical Questions.`);

  // 5. Seed HR Questions
  for (const h of comprehensiveHRQuestions) {
    await query(
      `INSERT INTO question_bank (id, round_type, company_tag, topic, difficulty, question_text, rubric)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (id) DO UPDATE SET
         topic = EXCLUDED.topic,
         difficulty = EXCLUDED.difficulty,
         question_text = EXCLUDED.question_text,
         rubric = EXCLUDED.rubric`,
      [
        h.id,
        h.round_type,
        h.company_tag,
        h.topic,
        h.difficulty,
        h.question_text,
        JSON.stringify(h.rubric)
      ]
    );
  }
  console.log(`✓ Seeded ${comprehensiveHRQuestions.length} HR Questions.`);

  const counts = await query(`
    SELECT round_type, count(*) as count FROM question_bank GROUP BY round_type
  `);
  console.log('\nUpdated Question Bank Counts:', counts.rows);

  process.exit(0);
}

seedComprehensive().catch(err => {
  console.error('Seeding error:', err);
  process.exit(1);
});
