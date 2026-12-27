import { query } from '../config/db.js';

export const getCompanies = async (req, res) => {
  try {
    const { search, industry, difficulty } = req.query;

    let sql = `
      SELECT c.*,
        COUNT(DISTINCT r.id) as role_count,
        COALESCE(
          json_agg(
            DISTINCT jsonb_build_object(
              'id', r.id,
              'title', r.title,
              'slug', r.slug,
              'experience_level', r.experience_level
            )
          ) FILTER (WHERE r.id IS NOT NULL), '[]'
        ) as roles
      FROM companies c
      LEFT JOIN job_roles r ON r.company_id = c.id
      WHERE 1=1
    `;
    const params = [];

    if (search) {
      params.push(`%${search.trim().toLowerCase()}%`);
      sql += ` AND (LOWER(c.name) LIKE $${params.length} OR LOWER(c.description) LIKE $${params.length} OR LOWER(c.hiring_pattern_summary) LIKE $${params.length})`;
    }

    if (industry && industry !== 'all') {
      params.push(`%${industry.trim().toLowerCase()}%`);
      sql += ` AND LOWER(c.industry) LIKE $${params.length}`;
    }

    if (difficulty && difficulty !== 'all') {
      params.push(difficulty);
      sql += ` AND c.difficulty_level = $${params.length}`;
    }

    sql += ` GROUP BY c.id ORDER BY c.name ASC`;

    const result = await query(sql, params);
    return res.json({ companies: result.rows });
  } catch (error) {
    console.error('[Get Companies Error]:', error);
    return res.status(500).json({ error: 'Failed to retrieve companies catalog.' });
  }
};

export const getCompanyBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    const compResult = await query(
      'SELECT * FROM companies WHERE slug = $1 OR id = $1',
      [slug]
    );

    if (compResult.rows.length === 0) {
      return res.status(404).json({ error: 'Company not found.' });
    }

    const company = compResult.rows[0];

    const rolesResult = await query(
      'SELECT * FROM job_roles WHERE company_id = $1 ORDER BY title ASC',
      [company.id]
    );

    const roles = [];
    for (const role of rolesResult.rows) {
      const roundsResult = await query(
        'SELECT * FROM simulation_rounds WHERE role_id = $1 ORDER BY round_number ASC',
        [role.id]
      );
      roles.push({
        ...role,
        rounds: roundsResult.rows
      });
    }

    company.roles = roles;

    return res.json({ company });
  } catch (error) {
    console.error('[Get Company By Slug Error]:', error);
    return res.status(500).json({ error: 'Failed to retrieve company details.' });
  }
};

export const getJobRoleDetails = async (req, res) => {
  try {
    const { roleId } = req.params;

    const roleResult = await query(
      `SELECT r.*, c.name as company_name, c.slug as company_slug, c.logo_url as company_logo, c.difficulty_level as company_difficulty
       FROM job_roles r
       JOIN companies c ON c.id = r.company_id
       WHERE r.id = $1`,
      [roleId]
    );

    if (roleResult.rows.length === 0) {
      return res.status(404).json({ error: 'Job role not found.' });
    }

    const role = roleResult.rows[0];

    const roundsResult = await query(
      'SELECT * FROM simulation_rounds WHERE role_id = $1 ORDER BY round_number ASC',
      [role.id]
    );

    role.rounds = roundsResult.rows;

    return res.json({ role });
  } catch (error) {
    console.error('[Get Job Role Details Error]:', error);
    return res.status(500).json({ error: 'Failed to fetch job role information.' });
  }
};
