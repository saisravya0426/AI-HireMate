import { v4 as uuidv4 } from 'uuid';
import { query } from '../config/db.js';
import { runCode } from '../services/codeRunner.js';
import {
  evaluateTechnicalInterview,
  evaluateHRInterview,
  evaluateGroupDiscussion,
  generateAdaptiveTechnicalTurn,
  predictPlacementReadiness
} from '../services/aiClient.js';
import {
  extractResumeRawText,
  parseResumeDetails,
  generateResumeTechnicalQuestions,
  generateResumeHRQuestions,
  generateResumeAdaptiveTurn,
  generateResumeHRAdaptiveTurn
} from '../services/resumeService.js';

export const startSimulation = async (req, res) => {
  try {
    const { roleId, standaloneRoundType } = req.body;
    const userId = req.user.id;

    if (!roleId) {
      return res.status(400).json({ error: 'Target job role is required.' });
    }

    const roleRes = await query(
      `SELECT r.*, c.name as company_name, c.slug as company_slug, c.logo_url as company_logo
       FROM job_roles r
       JOIN companies c ON c.id = r.company_id
       WHERE r.id = $1`,
      [roleId]
    );

    if (roleRes.rows.length === 0) {
      return res.status(404).json({ error: 'Job role not found.' });
    }

    const role = roleRes.rows[0];
    const roundsRes = await query(
      'SELECT * FROM simulation_rounds WHERE role_id = $1 ORDER BY round_number ASC',
      [roleId]
    );

    const sessionId = `sim-${uuidv4()}`;

    // Inherit user's existing resume if available and synthesize tailored questions
    const userRes = await query('SELECT resume_data FROM users WHERE id = $1', [userId]);
    const userResume = userRes.rows[0]?.resume_data;

    let resumeQuestions = {};
    let resumeData = {};

    if (userResume && typeof userResume === 'object' && userResume.all_skills?.length > 0) {
      resumeData = userResume;
      const userAttemptRes = await query('SELECT count(*) as count FROM simulation_sessions WHERE user_id = $1', [userId]);
      const attemptIndex = parseInt(userAttemptRes.rows[0]?.count || '0', 10);

      const tailoredTech = generateResumeTechnicalQuestions({
        resumeData: userResume,
        company: role.company_name,
        role: role.title,
        attemptIndex
      });

      const tailoredHR = generateResumeHRQuestions({
        resumeData: userResume,
        company: role.company_name,
        role: role.title,
        attemptIndex
      });

      resumeQuestions = {
        technical: tailoredTech,
        hr: tailoredHR
      };
    }

    await query(
      `INSERT INTO simulation_sessions (id, user_id, role_id, status, current_round_index, round_scores, skill_breakdown, resume_data, resume_questions)
       VALUES ($1, $2, $3, 'in_progress', 0, '{}', '{}', $4, $5)`,
      [sessionId, userId, roleId, JSON.stringify(resumeData), JSON.stringify(resumeQuestions)]
    );

    const session = {
      id: sessionId,
      user_id: userId,
      role_id: roleId,
      status: 'in_progress',
      current_round_index: 0,
      resume_data: resumeData,
      resume_questions: resumeQuestions,
      role,
      rounds: roundsRes.rows,
      standaloneRoundType: standaloneRoundType || null
    };

    return res.status(201).json({ session });
  } catch (error) {
    console.error('[Start Simulation Error]:', error);
    return res.status(500).json({ error: 'Failed to initiate simulation session.' });
  }
};

export const getActiveSession = async (req, res) => {
  try {
    const userId = req.user.id;

    const sessionRes = await query(
      `SELECT s.*, r.title as role_title, r.slug as role_slug, c.name as company_name, c.slug as company_slug, c.logo_url as company_logo
       FROM simulation_sessions s
       JOIN job_roles r ON r.id = s.role_id
       JOIN companies c ON c.id = r.company_id
       WHERE s.user_id = $1 AND s.status = 'in_progress'
       ORDER BY s.created_at DESC LIMIT 1`,
      [userId]
    );

    if (sessionRes.rows.length === 0) {
      return res.json({ session: null });
    }

    const session = sessionRes.rows[0];
    const roundsRes = await query(
      'SELECT * FROM simulation_rounds WHERE role_id = $1 ORDER BY round_number ASC',
      [session.role_id]
    );

    const submissionsRes = await query(
      'SELECT round_id, round_type, score_percentage, status, submitted_at FROM round_submissions WHERE session_id = $1',
      [session.id]
    );

    session.rounds = roundsRes.rows;
    session.submissions = submissionsRes.rows;

    return res.json({ session });
  } catch (error) {
    console.error('[Get Active Session Error]:', error);
    return res.status(500).json({ error: 'Failed to fetch active session.' });
  }
};

export const getSessionById = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const userId = req.user.id;

    const sessionRes = await query(
      `SELECT s.*, r.title as role_title, r.slug as role_slug, c.name as company_name, c.slug as company_slug, c.logo_url as company_logo, c.difficulty_level
       FROM simulation_sessions s
       JOIN job_roles r ON r.id = s.role_id
       JOIN companies c ON c.id = r.company_id
       WHERE s.id = $1 AND (s.user_id = $2 OR $3 = 'admin')`,
      [sessionId, userId, req.user.role]
    );

    if (sessionRes.rows.length === 0) {
      return res.status(404).json({ error: 'Simulation session not found.' });
    }

    const session = sessionRes.rows[0];

    const roundsRes = await query(
      'SELECT * FROM simulation_rounds WHERE role_id = $1 ORDER BY round_number ASC',
      [session.role_id]
    );

    const submissionsRes = await query(
      'SELECT * FROM round_submissions WHERE session_id = $1 ORDER BY submitted_at ASC',
      [sessionId]
    );

    session.rounds = roundsRes.rows;
    session.submissions = submissionsRes.rows;

    return res.json({ session });
  } catch (error) {
    console.error('[Get Session By Id Error]:', error);
    return res.status(500).json({ error: 'Failed to load session details.' });
  }
};

/**
 * Select dynamic, randomized, and company-tailored questions for any round
 * Guarantees fresh questions across attempts by excluding questions previously served to this user
 */
async function selectDynamicRoundContent(round, session) {
  const companySlug = session?.company_slug || 'general';
  const userId = session?.user_id;
  const sessionId = session?.id;
  let content = {};
  let assignedIds = [];

  // 1. Gather all question IDs previously seen by this user across other sessions
  let excludedIds = [];
  if (userId) {
    try {
      const pastSessionsRes = await query(
        `SELECT round_questions FROM simulation_sessions WHERE user_id = $1 AND id != $2`,
        [userId, sessionId || '']
      );
      for (const row of pastSessionsRes.rows) {
        if (row.round_questions && typeof row.round_questions === 'object') {
          for (const ids of Object.values(row.round_questions)) {
            if (Array.isArray(ids)) {
              excludedIds.push(...ids);
            }
          }
        }
      }
      excludedIds = [...new Set(excludedIds)];
    } catch (e) {
      console.warn('Could not query past user questions:', e.message);
    }
  }

  // Helper to fetch diverse questions with attempt exclusion
  const fetchFreshQuestions = async (roundType, targetLimit) => {
    if (excludedIds.length > 0) {
      const freshRes = await query(
        `SELECT * FROM question_bank
         WHERE round_type = $1 AND NOT (id = ANY($2))
         ORDER BY (CASE WHEN company_tag = $3 THEN 0 ELSE 1 END), RANDOM()
         LIMIT $4`,
        [roundType, excludedIds, companySlug, targetLimit]
      );
      if (freshRes.rows.length >= targetLimit) {
        return freshRes.rows;
      }
    }
    // Fallback: pick randomly if unvisited pool is smaller than required
    const fallbackRes = await query(
      `SELECT * FROM question_bank
       WHERE round_type = $1
       ORDER BY (CASE WHEN company_tag = $2 THEN 0 ELSE 1 END), RANDOM()
       LIMIT $3`,
      [roundType, companySlug, targetLimit]
    );
    return fallbackRes.rows;
  };

  if (round.round_type === 'oa') {
    const questions = await fetchFreshQuestions('oa', 10);
    assignedIds = questions.map(q => q.id);
    content = { questions };

  } else if (round.round_type === 'coding') {
    const problems = await fetchFreshQuestions('coding', 2);
    assignedIds = problems.map(p => p.id);
    const sanitizedProblems = problems.map(p => ({
      ...p,
      visible_test_cases: (p.test_cases || []).filter(tc => !tc.is_hidden)
    }));
    content = { problems: sanitizedProblems };

  } else if (round.round_type === 'gd') {
    let topicRes;
    if (excludedIds.length > 0) {
      topicRes = await query(
        `SELECT * FROM gd_topics WHERE NOT (id = ANY($1)) ORDER BY RANDOM() LIMIT 1`,
        [excludedIds]
      );
    }
    if (!topicRes || topicRes.rows.length === 0) {
      topicRes = await query(`SELECT * FROM gd_topics ORDER BY RANDOM() LIMIT 1`);
    }
    if (topicRes.rows.length > 0) {
      assignedIds = [topicRes.rows[0].id];
      content = { topic: topicRes.rows[0] };
    }

  } else if (round.round_type === 'technical') {
    const questions = await fetchFreshQuestions('technical', 3);
    assignedIds = questions.map(q => q.id);
    content = { questions };

  } else if (round.round_type === 'hr') {
    const questions = await fetchFreshQuestions('hr', 3);
    assignedIds = questions.map(q => q.id);
    content = { questions };
  }

  return { content, assignedIds };
}

export const getRoundData = async (req, res) => {
  try {
    const { sessionId, roundId } = req.params;

    const roundRes = await query(
      'SELECT * FROM simulation_rounds WHERE id = $1',
      [roundId]
    );

    if (roundRes.rows.length === 0) {
      return res.status(404).json({ error: 'Round not found.' });
    }

    const round = roundRes.rows[0];

    const sessionRes = await query(
      `SELECT s.*, c.name as company_name, c.slug as company_slug, c.difficulty_level
       FROM simulation_sessions s
       JOIN job_roles r ON r.id = s.role_id
       JOIN companies c ON c.id = r.company_id
       WHERE s.id = $1`,
      [sessionId]
    );

    const session = sessionRes.rows[0];
    const roundQuestions = session?.round_questions || {};
    const existingIds = roundQuestions[roundId];

    let content = {};

    // If this session already has assigned questions for this round, load them
    if (Array.isArray(existingIds) && existingIds.length > 0) {
      if (round.round_type === 'oa') {
        const qRes = await query(
          `SELECT id, round_type, topic, difficulty, question_text, options
           FROM question_bank WHERE id = ANY($1)`,
          [existingIds]
        );
        const map = new Map(qRes.rows.map(q => [q.id, q]));
        const ordered = existingIds.map(id => map.get(id)).filter(Boolean);
        if (ordered.length > 0) content = { questions: ordered };

      } else if (round.round_type === 'coding') {
        const cRes = await query(
          `SELECT id, round_type, topic, difficulty, question_text, starter_code, test_cases, rubric
           FROM question_bank WHERE id = ANY($1)`,
          [existingIds]
        );
        const map = new Map(cRes.rows.map(p => [p.id, p]));
        const ordered = existingIds.map(id => map.get(id)).filter(Boolean).map(p => ({
          ...p,
          visible_test_cases: (p.test_cases || []).filter(tc => !tc.is_hidden)
        }));
        if (ordered.length > 0) content = { problems: ordered };

      } else if (round.round_type === 'gd') {
        const tRes = await query('SELECT * FROM gd_topics WHERE id = $1', [existingIds[0]]);
        if (tRes.rows.length > 0) content = { topic: tRes.rows[0] };

      } else if (round.round_type === 'technical') {
        const tRes = await query(
          `SELECT id, topic, difficulty, question_text, rubric
           FROM question_bank WHERE id = ANY($1)`,
          [existingIds]
        );
        const map = new Map(tRes.rows.map(q => [q.id, q]));
        const ordered = existingIds.map(id => map.get(id)).filter(Boolean);
        if (ordered.length > 0) content = { questions: ordered };

      } else if (round.round_type === 'hr') {
        const hRes = await query(
          `SELECT id, topic, difficulty, question_text, rubric
           FROM question_bank WHERE id = ANY($1)`,
          [existingIds]
        );
        const map = new Map(hRes.rows.map(q => [q.id, q]));
        const ordered = existingIds.map(id => map.get(id)).filter(Boolean);
        if (ordered.length > 0) content = { questions: ordered };
      }
    }

    // Check if Technical round has dynamic resume-tailored questions
    if (round.round_type === 'technical') {
      const techQuestions = Array.isArray(session?.resume_questions)
        ? session.resume_questions
        : session?.resume_questions?.technical;

      if (Array.isArray(techQuestions) && techQuestions.length > 0) {
        content = {
          questions: techQuestions,
          is_resume_based: true,
          resume_data: session.resume_data || {}
        };
      }
    }

    // Check if HR round has dynamic resume-tailored questions
    if (round.round_type === 'hr') {
      const hrQuestions = session?.resume_questions?.hr;
      if (Array.isArray(hrQuestions) && hrQuestions.length > 0) {
        content = {
          questions: hrQuestions,
          is_resume_based: true,
          resume_data: session.resume_data || {}
        };
      }
    }

    // If not yet generated for this session, generate and persist dynamically
    if (!content.questions && !content.problems && !content.topic) {
      const generated = await selectDynamicRoundContent(round, session);
      content = generated.content;

      if (session && generated.assignedIds.length > 0) {
        roundQuestions[roundId] = generated.assignedIds;
        await query(
          'UPDATE simulation_sessions SET round_questions = $1 WHERE id = $2',
          [JSON.stringify(roundQuestions), sessionId]
        );
      }
    }

    const hasResume = Boolean(
      (session?.resume_data && session.resume_data.all_skills?.length > 0) ||
      (session?.resume_questions && (
        Array.isArray(session.resume_questions)
          ? session.resume_questions.length > 0
          : (session.resume_questions.technical?.length > 0 || session.resume_questions.hr?.length > 0)
      ))
    );

    return res.json({
      round,
      content: {
        ...content,
        has_resume: hasResume,
        resume_data: session?.resume_data || {},
        is_resume_based: Boolean(content.is_resume_based || (hasResume && (round.round_type === 'technical' || round.round_type === 'hr')))
      }
    });
  } catch (error) {
    console.error('[Get Round Data Error]:', error);
    return res.status(500).json({ error: 'Failed to retrieve round questions and guidelines.' });
  }
};

export const regenerateRoundData = async (req, res) => {
  try {
    const { sessionId, roundId } = req.params;

    const roundRes = await query(
      'SELECT * FROM simulation_rounds WHERE id = $1',
      [roundId]
    );

    if (roundRes.rows.length === 0) {
      return res.status(404).json({ error: 'Round not found.' });
    }

    const round = roundRes.rows[0];

    const sessionRes = await query(
      `SELECT s.*, c.name as company_name, c.slug as company_slug, c.difficulty_level
       FROM simulation_sessions s
       JOIN job_roles r ON r.id = s.role_id
       JOIN companies c ON c.id = r.company_id
       WHERE s.id = $1`,
      [sessionId]
    );

    const session = sessionRes.rows[0];

    // If technical round and has resume, re-generate questions based on resume
    if (round.round_type === 'technical' && session?.resume_data && session.resume_data.all_skills?.length > 0) {
      const tailoredQuestions = generateResumeTechnicalQuestions({
        resumeData: session.resume_data,
        company: session.company_name,
        role: session.role_title
      });

      await query(
        'UPDATE simulation_sessions SET resume_questions = $1 WHERE id = $2',
        [JSON.stringify(tailoredQuestions), sessionId]
      );

      return res.json({
        round,
        content: {
          questions: tailoredQuestions,
          is_resume_based: true,
          has_resume: true,
          resume_data: session.resume_data
        },
        regenerated: true
      });
    }

    const generated = await selectDynamicRoundContent(round, session);

    if (session && generated.assignedIds.length > 0) {
      const roundQuestions = session.round_questions || {};
      roundQuestions[roundId] = generated.assignedIds;
      await query(
        'UPDATE simulation_sessions SET round_questions = $1 WHERE id = $2',
        [JSON.stringify(roundQuestions), sessionId]
      );
    }

    return res.json({ round, content: generated.content, regenerated: true });
  } catch (error) {
    console.error('[Regenerate Round Data Error]:', error);
    return res.status(500).json({ error: 'Failed to regenerate dynamic questions.' });
  }
};

export const handleResumeUpload = async (req, res) => {
  try {
    const { sessionId, roundId } = req.params;
    const userId = req.user.id;

    const sessionRes = await query(
      `SELECT s.*, c.name as company_name, c.slug as company_slug, r.title as role_title
       FROM simulation_sessions s
       JOIN job_roles r ON r.id = s.role_id
       JOIN companies c ON c.id = r.company_id
       WHERE s.id = $1 AND s.user_id = $2`,
      [sessionId, userId]
    );

    if (sessionRes.rows.length === 0) {
      return res.status(404).json({ error: 'Session not found or unauthorized.' });
    }

    const session = sessionRes.rows[0];
    const file = req.file;
    const { resumeText } = req.body;

    const rawText = await extractResumeRawText(
      file ? file.buffer : null,
      file ? file.originalname : 'resume.txt',
      resumeText || ''
    );

    if (!rawText || rawText.trim().length < 15) {
      return res.status(400).json({ error: 'Could not extract text from the resume. Please upload a PDF/TXT file or paste resume text.' });
    }

    const parsedResume = parseResumeDetails(rawText);
    parsedResume.filename = file ? file.originalname : 'Direct Input Resume';
    parsedResume.uploaded_at = new Date().toISOString();

    // Calculate attempt index for question variation
    const userAttemptRes = await query('SELECT count(*) as count FROM simulation_sessions WHERE user_id = $1', [userId]);
    const attemptIndex = parseInt(userAttemptRes.rows[0]?.count || '0', 10);

    // Dynamically generate technical questions customized for candidate's resume and target company
    const tailoredTechQuestions = generateResumeTechnicalQuestions({
      resumeData: parsedResume,
      company: session.company_name,
      role: session.role_title,
      attemptIndex
    });

    // Dynamically generate behavioral HR questions customized for candidate's resume and target company
    const tailoredHRQuestions = generateResumeHRQuestions({
      resumeData: parsedResume,
      company: session.company_name,
      role: session.role_title,
      attemptIndex
    });

    const resumeQuestions = {
      technical: tailoredTechQuestions,
      hr: tailoredHRQuestions
    };

    // Save into simulation_sessions
    await query(
      `UPDATE simulation_sessions
       SET resume_data = $1, resume_questions = $2
       WHERE id = $3`,
      [JSON.stringify(parsedResume), JSON.stringify(resumeQuestions), sessionId]
    );

    // Save into users table
    await query(
      `UPDATE users
       SET resume_data = $1,
           technical_skills = CASE WHEN jsonb_array_length(technical_skills) = 0 THEN $2 ELSE technical_skills END
       WHERE id = $3`,
      [JSON.stringify(parsedResume), JSON.stringify(parsedResume.all_skills || []), userId]
    );

    const roundRes = await query('SELECT round_type FROM simulation_rounds WHERE id = $1', [roundId]);
    const roundType = roundRes.rows[0]?.round_type;

    return res.json({
      success: true,
      message: `Resume successfully analyzed. Tailored Technical and HR questions generated for ${session.company_name}.`,
      resume_data: parsedResume,
      technical_questions: tailoredTechQuestions,
      hr_questions: tailoredHRQuestions,
      questions: roundType === 'hr' ? tailoredHRQuestions : tailoredTechQuestions,
      is_resume_based: true
    });
  } catch (error) {
    console.error('[Handle Resume Upload Error]:', error);
    return res.status(500).json({ error: 'Failed to process resume and generate tailored interview questions.' });
  }
};

export const handleAdaptiveTurn = async (req, res) => {
  try {
    const { sessionId, roundId } = req.params;
    const { transcript, latestAnswer, questionContext, company, role, currentQuestion } = req.body;

    const sessionRes = await query(
      `SELECT s.resume_data, s.resume_questions, c.name as company_name, r.title as role_title
       FROM simulation_sessions s
       JOIN job_roles r ON r.id = s.role_id
       JOIN companies c ON c.id = r.company_id
       WHERE s.id = $1`,
      [sessionId]
    );

    const session = sessionRes.rows[0];
    const resumeData = session?.resume_data;

    const roundRes = await query('SELECT round_type FROM simulation_rounds WHERE id = $1', [roundId]);
    const roundType = roundRes.rows[0]?.round_type || 'technical';

    let result;
    if (roundType === 'hr') {
      if (resumeData && resumeData.all_skills && resumeData.all_skills.length > 0) {
        result = generateResumeHRAdaptiveTurn({
          transcript: transcript || [],
          latestAnswer: latestAnswer || '',
          currentQuestion,
          resumeData,
          company: company || session?.company_name || 'Tech Employer',
          role: role || session?.role_title || 'Software Engineer'
        });
      } else {
        result = await generateAdaptiveTechnicalTurn({
          transcript: transcript || [],
          latestAnswer: latestAnswer || '',
          questionContext: questionContext || currentQuestion?.question_text,
          company: company || 'Tech Employer',
          role: role || 'Software Engineer'
        });
      }
    } else {
      // Technical round
      if (resumeData && resumeData.all_skills && resumeData.all_skills.length > 0) {
        result = generateResumeAdaptiveTurn({
          transcript: transcript || [],
          latestAnswer: latestAnswer || '',
          currentQuestion,
          resumeData,
          company: company || session?.company_name || 'Tech Employer',
          role: role || session?.role_title || 'Software Engineer'
        });
      } else {
        result = await generateAdaptiveTechnicalTurn({
          transcript: transcript || [],
          latestAnswer: latestAnswer || '',
          questionContext,
          company: company || 'Tech Employer',
          role: role || 'Software Engineer'
        });
      }
    }

    return res.json(result);
  } catch (error) {
    console.error('[Adaptive Turn Error]:', error);
    return res.status(500).json({
      evaluation: { score: 20, observation: 'Error processing interview turn' },
      followUp: 'Can you describe the primary trade-offs you considered in your response?'
    });
  }
};

export const submitRound = async (req, res) => {
  try {
    const { sessionId, roundId } = req.params;
    const { round_type, responses } = req.body;
    const userId = req.user.id;

    const sessionRes = await query(
      `SELECT s.*, r.title as role_title, c.name as company_name, c.difficulty_level
       FROM simulation_sessions s
       JOIN job_roles r ON r.id = s.role_id
       JOIN companies c ON c.id = r.company_id
       WHERE s.id = $1 AND s.user_id = $2`,
      [sessionId, userId]
    );

    if (sessionRes.rows.length === 0) {
      return res.status(404).json({ error: 'Session not found or unauthorized.' });
    }

    const session = sessionRes.rows[0];
    let scorePercentage = 0;
    let aiFeedback = {};
    let metrics = {};

    // 1. Online Assessment (OA)
    if (round_type === 'oa') {
      const userAnswers = responses.answers || {};
      const qIds = Object.keys(userAnswers);

      let correctCount = 0;
      let reviewDetails = [];

      if (qIds.length > 0) {
        const questionsRes = await query(
          'SELECT id, topic, correct_answer, explanation, question_text FROM question_bank WHERE id = ANY($1)',
          [qIds]
        );

        questionsRes.rows.forEach(q => {
          const userSelected = userAnswers[q.id];
          const isCorrect = userSelected === q.correct_answer;
          if (isCorrect) correctCount++;

          reviewDetails.push({
            question_id: q.id,
            question_text: q.question_text,
            topic: q.topic,
            user_selected: userSelected,
            correct_answer: q.correct_answer,
            explanation: q.explanation,
            is_correct: isCorrect
          });
        });

        scorePercentage = Math.round((correctCount / questionsRes.rows.length) * 100);
      } else {
        scorePercentage = 0;
      }

      aiFeedback = {
        summary: `Online Assessment: ${correctCount}/${qIds.length} correct (${scorePercentage}%). Cutoff is 65%.`,
        strengths: scorePercentage >= 65 ? ['Passed OA sectional cutoff with sound quantitative accuracy', 'Solid computer science foundations'] : [],
        weaknesses: scorePercentage < 65 ? [`Scored ${scorePercentage}%, failing the 65% OA cutoff`, 'Review Permutations, Time & Work, and Database normalization rules'] : ['Improve calculation speed under strict countdown'],
        review_details: reviewDetails
      };
      metrics = { correctCount, totalQuestions: qIds.length };
    }

    // 2. Real Algorithmic Coding Round
    else if (round_type === 'coding') {
      const { problemId, language, code } = responses;

      const problemRes = await query(
        'SELECT * FROM question_bank WHERE id = $1',
        [problemId || 'code-q-001']
      );

      const problem = problemRes.rows[0];
      const testCases = problem ? problem.test_cases : [];

      const execResult = await runCode({ language, code, testCases });
      scorePercentage = execResult.score;

      const strengths = [];
      const weaknesses = [];

      if (execResult.success && execResult.passed_count === execResult.total_test_cases) {
        strengths.push(`Passed all ${execResult.total_test_cases}/${execResult.total_test_cases} test cases`);
        strengths.push(`Optimal ${execResult.complexity_feedback.estimated_time_complexity} time complexity achieved`);
      } else if (execResult.passed_count > 0) {
        strengths.push(`Passed ${execResult.passed_count}/${execResult.total_test_cases} test cases`);
        weaknesses.push('Failed edge-case or hidden test cases. Check boundary constraints.');
      } else {
        weaknesses.push(`Code failed execution: ${execResult.error || '0 test cases passed'}`);
        weaknesses.push('Verify syntax and validate return values before submission.');
      }

      aiFeedback = {
        summary: `Coding round: ${execResult.passed_count}/${execResult.total_test_cases} test cases passed (${scorePercentage}%).`,
        strengths,
        weaknesses,
        complexity_analysis: execResult.complexity_feedback,
        execution_results: execResult.results,
        compiler_error: execResult.error || null
      };
      metrics = {
        passedCount: execResult.passed_count,
        totalTestCases: execResult.total_test_cases,
        executionTimeMs: execResult.execution_time_ms
      };
    }

    // 3. Group Discussion
    else if (round_type === 'gd') {
      const { topicTitle, candidateTranscript, peerTranscripts } = responses;
      const gdEval = await evaluateGroupDiscussion({
        topic: topicTitle || 'Generative AI in Software Engineering',
        candidateTranscript: candidateTranscript || '',
        peerTranscripts: peerTranscripts || []
      });

      scorePercentage = gdEval.score;
      aiFeedback = gdEval.feedback;
      metrics = {
        wordCount: (candidateTranscript || '').split(' ').length,
        relevanceScore: aiFeedback.relevance_score !== undefined ? aiFeedback.relevance_score : scorePercentage,
        reasoningScore: aiFeedback.reasoning_score !== undefined ? aiFeedback.reasoning_score : scorePercentage,
        articulationScore: aiFeedback.articulation_score !== undefined ? aiFeedback.articulation_score : scorePercentage,
        breakdown: aiFeedback.metrics_breakdown || {}
      };
    }

    // 4. Technical Interview
    else if (round_type === 'technical') {
      const { transcript, questionContext } = responses;
      const techEval = await evaluateTechnicalInterview({
        company: session.company_name,
        role: session.role_title,
        transcript: transcript || [],
        questionContext
      });

      scorePercentage = techEval.score;
      aiFeedback = techEval.feedback;
      aiFeedback.adaptive_followup = techEval.adaptive_followup;
      metrics = {
        responseTurnCount: (transcript || []).length,
        breakdown: aiFeedback.metrics_breakdown || {}
      };
    }

    // 5. HR Behavioral Interview
    else if (round_type === 'hr') {
      const { transcript } = responses;
      const hrEval = await evaluateHRInterview({
        company: session.company_name,
        role: session.role_title,
        transcript: transcript || []
      });

      scorePercentage = hrEval.score;
      aiFeedback = hrEval.feedback;
      metrics = {
        starBreakdown: aiFeedback.star_components || {},
        breakdown: aiFeedback.metrics_breakdown || {}
      };
    }

    // Save submission record
    const submissionId = `sub-${uuidv4()}`;
    const cutoffs = { oa: 65, coding: 65, gd: 60, technical: 65, hr: 70 };
    const passingCutoff = cutoffs[round_type] || 65;
    const status = scorePercentage >= passingCutoff ? 'passed' : 'needs_improvement';

    await query(
      `INSERT INTO round_submissions (id, session_id, round_id, round_type, score_percentage, status, raw_responses, ai_feedback, metrics)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
      [
        submissionId,
        sessionId,
        roundId,
        round_type,
        scorePercentage,
        status,
        JSON.stringify(responses),
        JSON.stringify(aiFeedback),
        JSON.stringify(metrics)
      ]
    );

    const currentScores = session.round_scores || {};
    currentScores[round_type] = scorePercentage;

    const nextRoundIndex = (session.current_round_index || 0) + 1;
    let isSessionCompleted = nextRoundIndex >= 5 || round_type === 'hr';

    let overallReadiness = null;
    let skillBreakdown = session.skill_breakdown || {};
    let summaryStrengths = [];
    let summaryWeaknesses = [];
    let skillGaps = [];
    let preparationPlan = {};
    let cutoffResults = {};

    if (isSessionCompleted) {
      const oaScore = currentScores.oa !== undefined ? currentScores.oa : 0;
      const codingScore = currentScores.coding !== undefined ? currentScores.coding : 0;
      const gdScore = currentScores.gd !== undefined ? currentScores.gd : 0;
      const techScore = currentScores.technical !== undefined ? currentScores.technical : 0;
      const hrScore = currentScores.hr !== undefined ? currentScores.hr : 0;

      const pred = await predictPlacementReadiness({
        oa: oaScore,
        coding: codingScore,
        gd: gdScore,
        technical: techScore,
        hr: hrScore
      });

      overallReadiness = pred.overall_readiness_score;

      skillBreakdown = {
        problem_solving: Math.round(codingScore * 0.6 + oaScore * 0.4),
        programming: codingScore,
        technical_knowledge: Math.round(techScore * 0.7 + oaScore * 0.3),
        communication: Math.round(gdScore * 0.5 + hrScore * 0.5),
        reasoning: Math.round(oaScore * 0.6 + gdScore * 0.4),
        behavioral_skills: hrScore
      };

      // Check Sectional Cutoffs
      const failedRounds = [];
      if (oaScore < cutoffs.oa) failedRounds.push(`Online Assessment (${oaScore}% vs ${cutoffs.oa}%)`);
      if (codingScore < cutoffs.coding) failedRounds.push(`Coding Round (${codingScore}% vs ${cutoffs.coding}%)`);
      if (gdScore < cutoffs.gd) failedRounds.push(`Group Discussion (${gdScore}% vs ${cutoffs.gd}%)`);
      if (techScore < cutoffs.technical) failedRounds.push(`Technical Interview (${techScore}% vs ${cutoffs.technical}%)`);
      if (hrScore < cutoffs.hr) failedRounds.push(`HR Behavioral (${hrScore}% vs ${cutoffs.hr}%)`);

      const isAllCutoffsCleared = failedRounds.length === 0;

      cutoffResults = {
        is_all_cutoffs_cleared: isAllCutoffsCleared,
        failed_count: failedRounds.length,
        failed_rounds: failedRounds,
        summary: isAllCutoffsCleared
          ? 'All Sectional Cutoffs Cleared: Performance meets the baseline selection criteria.'
          : `Sectional Cutoffs Missed in ${failedRounds.length} round(s): ${failedRounds.join(', ')}.`
      };

      // Truthful Strengths: only award if candidate actually met or exceeded the threshold
      if (codingScore >= cutoffs.coding) {
        summaryStrengths.push(`Coding Round (${codingScore}%): Solved algorithmic challenge with valid time/space complexity.`);
      }
      if (gdScore >= cutoffs.gd) {
        summaryStrengths.push(`Group Discussion (${gdScore}%): Articulated relevant viewpoints addressing peer arguments.`);
      }
      if (techScore >= cutoffs.technical) {
        summaryStrengths.push(`Technical Interview (${techScore}%): Sound knowledge of core data structures and systems.`);
      }
      if (hrScore >= cutoffs.hr) {
        summaryStrengths.push(`HR Behavioral (${hrScore}%): Structured STAR framing with clear individual initiative.`);
      }
      if (oaScore >= cutoffs.oa) {
        summaryStrengths.push(`Online Assessment (${oaScore}%): Passed quantitative and logical reasoning cutoffs.`);
      }

      if (summaryStrengths.length === 0) {
        summaryStrengths.push('Completed all simulated recruitment rounds under timed conditions.');
      }

      // Truthful Weaknesses: specifically flag each failed round
      if (oaScore < cutoffs.oa) {
        summaryWeaknesses.push(`Online Assessment (${oaScore}%): Below the 65% cutoff. Deficiencies in quantitative word problems and core CS MCQs.`);
      }
      if (codingScore < cutoffs.coding) {
        summaryWeaknesses.push(`Coding Round (${codingScore}%): Below the 65% cutoff. Code failed compilation or failed test cases.`);
      }
      if (techScore < cutoffs.technical) {
        summaryWeaknesses.push(`Technical Interview (${techScore}%): Below the 65% cutoff. Responses lacked depth or were non-substantive on Hash Tables and concurrency.`);
      }
      if (hrScore < cutoffs.hr) {
        summaryWeaknesses.push(`HR Behavioral (${hrScore}%): Below the 70% cutoff. Failed to apply the STAR framework (Situation, Task, Action, Result).`);
      }
      if (gdScore < cutoffs.gd) {
        summaryWeaknesses.push(`Group Discussion (${gdScore}%): Below the 60% cutoff. Contribution lacked topical arguments related to the prompt.`);
      }

      // Granular Skill Gaps
      skillGaps = [
        { topic: 'Online Assessment Fundamentals', priority: oaScore < cutoffs.oa ? 'High' : 'Low', round: 'OA', current_score: oaScore, target_score: cutoffs.oa },
        { topic: 'Algorithmic Coding & Compilation', priority: codingScore < cutoffs.coding ? 'High' : 'Low', round: 'Coding', current_score: codingScore, target_score: cutoffs.coding },
        { topic: 'Technical DSA Verbal Defense', priority: techScore < cutoffs.technical ? 'High' : 'Medium', round: 'Technical', current_score: techScore, target_score: cutoffs.technical },
        { topic: 'STAR Behavioral Articulation', priority: hrScore < cutoffs.hr ? 'High' : 'Low', round: 'HR', current_score: hrScore, target_score: cutoffs.hr },
        { topic: 'Group Discussion Arguments', priority: gdScore < cutoffs.gd ? 'Medium' : 'Low', round: 'GD', current_score: gdScore, target_score: cutoffs.gd }
      ];

      // Personalized Action Plan based on lowest scoring rounds
      const lowestRound = [
        { name: 'Online Assessment', score: oaScore, focus: 'Quantitative Aptitude & CS Fundamentals' },
        { name: 'Coding Round', score: codingScore, focus: 'Data Structures & Compile-Ready Code' },
        { name: 'Technical Interview', score: techScore, focus: 'Hash Tables, ACID & OS Concurrency' },
        { name: 'HR Round', score: hrScore, focus: 'STAR Behavioral Framework Practice' }
      ].sort((a, b) => a.score - b.score)[0];

      preparationPlan = {
        duration_days: 14,
        primary_gap: lowestRound.name,
        milestones: [
          { day: 'Days 1-3', focus: `Priority Focus: ${lowestRound.focus}`, tasks: [`Remediate primary gap in ${lowestRound.name} (scored ${lowestRound.score}%)`, 'Review foundational principles and syntax rules'] },
          { day: 'Days 4-7', focus: 'DSA & Systems Internal Defense', tasks: ['Trace Hash Table collision mechanics and Big-O trade-offs', 'Practice answering aloud in 90 seconds'] },
          { day: 'Days 8-10', focus: 'Behavioral STAR Framework Polish', tasks: ['Draft 3 project stories with Situation, Task, Action, Result', 'Quantify all outcomes with metrics and percentages'] },
          { day: 'Days 11-14', focus: `Full Re-attempt for ${session.company_name}`, tasks: [`Re-attempt ${session.company_name} mock simulation`, 'Verify all 5 sectional cutoffs are cleared'] }
        ]
      };

      await query(
        `UPDATE simulation_sessions
         SET status = 'completed',
             current_round_index = $1,
             overall_readiness_score = $2,
             round_scores = $3,
             skill_breakdown = $4,
             summary_strengths = $5,
             summary_weaknesses = $6,
             skill_gaps = $7,
             preparation_plan = $8,
             completed_at = CURRENT_TIMESTAMP
         WHERE id = $9`,
        [
          nextRoundIndex,
          overallReadiness,
          JSON.stringify(currentScores),
          JSON.stringify(skillBreakdown),
          JSON.stringify(summaryStrengths),
          JSON.stringify(summaryWeaknesses),
          JSON.stringify(skillGaps),
          JSON.stringify(preparationPlan),
          sessionId
        ]
      );
    } else {
      await query(
        `UPDATE simulation_sessions
         SET current_round_index = $1,
             round_scores = $2
         WHERE id = $3`,
        [nextRoundIndex, JSON.stringify(currentScores), sessionId]
      );
    }

    return res.json({
      submission_id: submissionId,
      round_type,
      score_percentage: scorePercentage,
      status,
      ai_feedback: aiFeedback,
      metrics,
      is_session_completed: isSessionCompleted,
      next_round_index: nextRoundIndex,
      overall_readiness_score: overallReadiness,
      cutoff_results: cutoffResults
    });
  } catch (error) {
    console.error('[Submit Round Error]:', error);
    return res.status(500).json({ error: 'Failed to record round submission.' });
  }
};

export const getFinalAnalysis = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const userId = req.user.id;

    const sessionRes = await query(
      `SELECT s.*, r.title as role_title, c.name as company_name, c.slug as company_slug, c.logo_url as company_logo, c.difficulty_level
       FROM simulation_sessions s
       JOIN job_roles r ON r.id = s.role_id
       JOIN companies c ON c.id = r.company_id
       WHERE s.id = $1 AND (s.user_id = $2 OR $3 = 'admin')`,
      [sessionId, userId, req.user.role]
    );

    if (sessionRes.rows.length === 0) {
      return res.status(404).json({ error: 'Simulation session not found.' });
    }

    const session = sessionRes.rows[0];

    const submissionsRes = await query(
      `SELECT rs.*, sr.title as round_title, sr.round_number
       FROM round_submissions rs
       JOIN simulation_rounds sr ON sr.id = rs.round_id
       WHERE rs.session_id = $1
       ORDER BY sr.round_number ASC`,
      [sessionId]
    );

    session.submissions = submissionsRes.rows;

    return res.json({ analysis: session });
  } catch (error) {
    console.error('[Get Final Analysis Error]:', error);
    return res.status(500).json({ error: 'Failed to retrieve AI performance analysis.' });
  }
};

export const getMyHistory = async (req, res) => {
  try {
    const userId = req.user.id;

    const historyRes = await query(
      `SELECT s.id, s.status, s.overall_readiness_score, s.round_scores, s.created_at, s.completed_at,
              r.title as role_title, c.name as company_name, c.logo_url as company_logo, c.difficulty_level
       FROM simulation_sessions s
       JOIN job_roles r ON r.id = s.role_id
       JOIN companies c ON c.id = r.company_id
       WHERE s.user_id = $1
       ORDER BY s.created_at DESC`,
      [userId]
    );

    return res.json({ history: historyRes.rows });
  } catch (error) {
    console.error('[Get My History Error]:', error);
    return res.status(500).json({ error: 'Failed to retrieve simulation history.' });
  }
};
