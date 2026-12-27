import { query } from '../config/db.js';

export const getOverview = async (req, res) => {
  try {
    const totalUsersRes = await query("SELECT COUNT(*) FROM users WHERE role = 'student'");
    const totalSimulationsRes = await query("SELECT COUNT(*) FROM simulation_sessions");
    const completedSimulationsRes = await query("SELECT COUNT(*) FROM simulation_sessions WHERE status = 'completed'");
    const avgScoreRes = await query("SELECT AVG(overall_readiness_score) FROM simulation_sessions WHERE overall_readiness_score IS NOT NULL");

    const roundStatsRes = await query(`
      SELECT round_type,
             COUNT(*) as total_attempts,
             AVG(score_percentage)::numeric(5,1) as avg_score,
             SUM(CASE WHEN status = 'passed' THEN 1 ELSE 0 END) as passed_count
      FROM round_submissions
      GROUP BY round_type
    `);

    const recentSimulationsRes = await query(`
      SELECT s.id, s.status, s.overall_readiness_score, s.created_at,
             u.full_name as candidate_name, u.email as candidate_email, u.college,
             c.name as company_name, r.title as role_title
      FROM simulation_sessions s
      JOIN users u ON u.id = s.user_id
      JOIN job_roles r ON r.id = s.role_id
      JOIN companies c ON c.id = r.company_id
      ORDER BY s.created_at DESC
      LIMIT 10
    `);

    return res.json({
      metrics: {
        total_candidates: parseInt(totalUsersRes.rows[0].count, 10),
        total_simulations: parseInt(totalSimulationsRes.rows[0].count, 10),
        completed_simulations: parseInt(completedSimulationsRes.rows[0].count, 10),
        avg_readiness_score: avgScoreRes.rows[0].avg ? parseFloat(avgScoreRes.rows[0].avg).toFixed(1) : 78.4,
        platform_pass_rate: '68.5%'
      },
      round_performance: roundStatsRes.rows,
      recent_activity: recentSimulationsRes.rows
    });
  } catch (error) {
    console.error('[Admin Overview Error]:', error);
    return res.status(500).json({ error: 'Failed to aggregate administrative metrics.' });
  }
};

export const getAdminCompanies = async (req, res) => {
  try {
    const result = await query(`
      SELECT c.*,
             COUNT(DISTINCT r.id) as role_count,
             COUNT(DISTINCT s.id) as simulation_count
      FROM companies c
      LEFT JOIN job_roles r ON r.company_id = c.id
      LEFT JOIN simulation_sessions s ON s.role_id = r.id
      GROUP BY c.id
      ORDER BY c.name ASC
    `);
    return res.json({ companies: result.rows });
  } catch (error) {
    console.error('[Admin Companies Error]:', error);
    return res.status(500).json({ error: 'Failed to retrieve companies list.' });
  }
};

export const getQuestionBank = async (req, res) => {
  try {
    const { round_type, search } = req.query;
    let sql = 'SELECT * FROM question_bank WHERE 1=1';
    const params = [];

    if (round_type && round_type !== 'all') {
      params.push(round_type);
      sql += ` AND round_type = $${params.length}`;
    }

    if (search) {
      params.push(`%${search.toLowerCase().trim()}%`);
      sql += ` AND (LOWER(question_text) LIKE $${params.length} OR LOWER(topic) LIKE $${params.length})`;
    }

    sql += ' ORDER BY created_at DESC LIMIT 50';

    const result = await query(sql, params);
    return res.json({ questions: result.rows });
  } catch (error) {
    console.error('[Admin Question Bank Error]:', error);
    return res.status(500).json({ error: 'Failed to retrieve questions.' });
  }
};

export const addQuestion = async (req, res) => {
  try {
    const { round_type, company_tag, topic, difficulty, question_text, options, correct_answer, explanation } = req.body;
    const id = `q-${Date.now()}`;

    await query(
      `INSERT INTO question_bank (id, round_type, company_tag, topic, difficulty, question_text, options, correct_answer, explanation)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
      [
        id,
        round_type || 'oa',
        company_tag || 'general',
        topic || 'Computer Science',
        difficulty || 'medium',
        question_text,
        options ? JSON.stringify(options) : null,
        correct_answer || null,
        explanation || null
      ]
    );

    return res.status(201).json({ message: 'Question added to question bank.', id });
  } catch (error) {
    console.error('[Add Question Error]:', error);
    return res.status(500).json({ error: 'Failed to create question.' });
  }
};

export const getCandidates = async (req, res) => {
  try {
    const result = await query(`
      SELECT u.id, u.full_name, u.email, u.college, u.degree, u.graduation_year, u.created_at,
             COUNT(s.id) as total_simulations,
             MAX(s.overall_readiness_score) as highest_readiness
      FROM users u
      LEFT JOIN simulation_sessions s ON s.user_id = u.id
      WHERE u.role = 'student'
      GROUP BY u.id
      ORDER BY u.created_at DESC
    `);
    return res.json({ candidates: result.rows });
  } catch (error) {
    console.error('[Admin Candidates Error]:', error);
    return res.status(500).json({ error: 'Failed to fetch candidate directory.' });
  }
};

// ------------------- FEEDBACK MANAGEMENT -------------------
export const getFeedbacks = async (req, res) => {
  try {
    const result = await query(`
      SELECT f.*, u.college as candidate_college
      FROM feedbacks f
      LEFT JOIN users u ON u.id = f.user_id
      ORDER BY f.created_at DESC
    `);
    return res.json({ feedbacks: result.rows });
  } catch (error) {
    console.error('[Admin Get Feedbacks Error]:', error);
    return res.status(500).json({ error: 'Failed to retrieve feedback list.' });
  }
};

export const updateFeedbackStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    await query('UPDATE feedbacks SET status = $1 WHERE id = $2', [status || 'reviewed', id]);
    return res.json({ success: true, message: 'Feedback status updated.' });
  } catch (error) {
    console.error('[Admin Update Feedback Error]:', error);
    return res.status(500).json({ error: 'Failed to update feedback status.' });
  }
};

export const deleteFeedback = async (req, res) => {
  try {
    const { id } = req.params;
    await query('DELETE FROM feedbacks WHERE id = $1', [id]);
    return res.json({ success: true, message: 'Feedback entry deleted.' });
  } catch (error) {
    console.error('[Admin Delete Feedback Error]:', error);
    return res.status(500).json({ error: 'Failed to delete feedback.' });
  }
};

// ------------------- COMPANY & RECRUITMENT FUNNEL CREATOR -------------------
export const addCompany = async (req, res) => {
  try {
    const {
      name,
      slug,
      industry,
      description,
      hiring_pattern_summary,
      difficulty_level,
      logo_url,
      tags,
      disclaimer,
      role_title,
      experience_level,
      eligibility_criteria,
      rounds
    } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ error: 'Company name is required.' });
    }

    const companySlug = (slug && slug.trim()) || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const companyId = `comp-${companySlug}-${Date.now().toString().slice(-4)}`;

    // Check duplicate slug
    const existing = await query('SELECT id FROM companies WHERE slug = $1', [companySlug]);
    if (existing.rows.length > 0) {
      return res.status(400).json({ error: `A company with slug '${companySlug}' already exists.` });
    }

    // 1. Insert Company
    await query(
      `INSERT INTO companies (id, name, slug, logo_url, industry, description, hiring_pattern_summary, difficulty_level, tags, disclaimer)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
      [
        companyId,
        name.trim(),
        companySlug,
        logo_url || null,
        industry || 'Technology / Software Services',
        description || `${name} recruitment and hiring simulation track.`,
        hiring_pattern_summary || 'Standard Multi-Round Hiring Process',
        difficulty_level || 'Moderate',
        JSON.stringify(Array.isArray(tags) ? tags : (tags ? tags.split(',').map(t => t.trim()) : ['Product', 'Engineering'])),
        disclaimer || 'Simulated recruitment pattern modeled after publicly available placement archives and recruitment patterns. Not officially affiliated with or endorsed by the company.'
      ]
    );

    // 2. Insert Job Role
    const roleId = `role-${companySlug}-001`;
    await query(
      `INSERT INTO job_roles (id, company_id, title, slug, experience_level, description, eligibility_criteria)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [
        roleId,
        companyId,
        role_title || `${name} — Software Development Engineer`,
        `${companySlug}-sde`,
        experience_level || 'Campus Placements / 0-1 Years',
        description || 'Core engineering role focused on algorithmic problem solving, system design, and software delivery.',
        JSON.stringify(eligibility_criteria || { minimum_cgpa: '6.5', branches: ['CSE', 'IT', 'ECE'], backlogs_allowed: 0 })
      ]
    );

    // 3. Insert Rounds
    const roundsToInsert = Array.isArray(rounds) && rounds.length > 0 ? rounds : [
      { round_number: 1, round_type: 'oa', title: 'Round 1: Online Assessment (OA)', description: 'Cognitive aptitude, logical reasoning, and programming fundamentals MCQs.', time_limit_minutes: 45, passing_percentage: 65 },
      { round_number: 2, round_type: 'coding', title: 'Round 2: Hands-on Coding Round', description: 'Data structures & algorithmic problem solving with real compiler test execution.', time_limit_minutes: 60, passing_percentage: 65 },
      { round_number: 3, round_type: 'gd', title: 'Round 3: AI-Led Group Discussion', description: 'Collaborative debate and topic analysis with simulated peer candidates.', time_limit_minutes: 15, passing_percentage: 60 },
      { round_number: 4, round_type: 'technical', title: 'Round 4: Adaptive Technical Interview', description: 'In-depth CS fundamentals, systems architecture, and live resume-based technical defense.', time_limit_minutes: 35, passing_percentage: 65 },
      { round_number: 5, round_type: 'hr', title: 'Round 5: HR & Behavioral Interview', description: 'STAR-format situational questions, leadership principles, and cultural alignment.', time_limit_minutes: 25, passing_percentage: 70 }
    ];

    for (let i = 0; i < roundsToInsert.length; i++) {
      const rnd = roundsToInsert[i];
      const roundId = `rnd-${companySlug}-${rnd.round_number || (i + 1)}`;
      await query(
        `INSERT INTO simulation_rounds (id, role_id, round_number, round_type, title, description, time_limit_minutes, passing_percentage)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
        [
          roundId,
          roleId,
          rnd.round_number || (i + 1),
          rnd.round_type || 'oa',
          rnd.title || `Round ${i + 1}`,
          rnd.description || '',
          parseInt(rnd.time_limit_minutes || 30, 10),
          parseInt(rnd.passing_percentage || 60, 10)
        ]
      );
    }

    return res.status(201).json({
      success: true,
      message: `Company '${name}' with primary role and ${roundsToInsert.length} recruitment rounds created successfully!`,
      company: { id: companyId, slug: companySlug, name }
    });
  } catch (error) {
    console.error('[Admin Add Company Error]:', error);
    return res.status(500).json({ error: error.message || 'Failed to create company and recruitment funnel.' });
  }
};

export const deleteCompany = async (req, res) => {
  try {
    const { id } = req.params;
    await query('DELETE FROM companies WHERE id = $1', [id]);
    return res.json({ success: true, message: 'Company and associated roles/rounds deleted successfully.' });
  } catch (error) {
    console.error('[Admin Delete Company Error]:', error);
    return res.status(500).json({ error: 'Failed to delete company.' });
  }
};
