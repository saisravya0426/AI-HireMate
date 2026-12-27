import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { query } from '../config/db.js';

const JWT_SECRET = process.env.JWT_SECRET || 'ai_hiremate_jwt_secret_token_secure_2026';
const JWT_EXPIRES_IN = '7d';

const generateToken = (userId, role) => {
  return jwt.sign({ userId, role }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
};

export const register = async (req, res) => {
  try {
    const {
      full_name,
      email,
      password,
      college,
      degree,
      graduation_year,
      technical_skills,
      target_companies,
      target_roles,
      preparation_goals
    } = req.body;

    if (!full_name || !email || !password) {
      return res.status(400).json({ error: 'Full name, email, and password are required.' });
    }

    const existingUser = await query('SELECT id FROM users WHERE email = $1', [email.toLowerCase().trim()]);
    if (existingUser.rows.length > 0) {
      return res.status(409).json({ error: 'An account with this email address already exists.' });
    }

    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);
    const userId = `usr-${uuidv4()}`;

    const insertResult = await query(
      `INSERT INTO users (
        id, full_name, email, password_hash, college, degree, graduation_year,
        technical_skills, target_companies, target_roles, preparation_goals, role
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, 'student')
      RETURNING id, full_name, email, college, degree, graduation_year, technical_skills, target_companies, target_roles, preparation_goals, role, created_at`,
      [
        userId,
        full_name.trim(),
        email.toLowerCase().trim(),
        password_hash,
        college || 'University Engineering College',
        degree || 'B.Tech / B.E.',
        graduation_year || '2026',
        JSON.stringify(technical_skills || ['Data Structures & Algorithms', 'Python', 'Problem Solving']),
        JSON.stringify(target_companies || ['TCS', 'Amazon', 'Infosys']),
        JSON.stringify(target_roles || ['Software Developer']),
        preparation_goals || 'Prepare for upcoming campus placement season and secure SDE offer.'
      ]
    );

    const user = insertResult.rows[0];
    const token = generateToken(user.id, user.role);

    return res.status(201).json({
      message: 'Registration successful! Welcome to AI HireMate.',
      token,
      user
    });
  } catch (error) {
    console.error('[Register Error]:', error);
    return res.status(500).json({ error: 'An unexpected error occurred during registration.' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const result = await query(
      'SELECT id, full_name, email, password_hash, college, degree, graduation_year, technical_skills, target_companies, target_roles, preparation_goals, role FROM users WHERE email = $1',
      [email.toLowerCase().trim()]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const user = result.rows[0];
    const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    delete user.password_hash;
    const token = generateToken(user.id, user.role);

    return res.json({
      message: 'Sign in successful.',
      token,
      user
    });
  } catch (error) {
    console.error('[Login Error]:', error);
    return res.status(500).json({ error: 'Server error during sign in.' });
  }
};

export const demoLogin = async (req, res) => {
  try {
    const { mode = 'student' } = req.body;
    const targetEmail = mode === 'admin' ? 'admin@hiremate.ai' : 'demo@hiremate.ai';

    const result = await query(
      'SELECT id, full_name, email, college, degree, graduation_year, technical_skills, target_companies, target_roles, preparation_goals, role FROM users WHERE email = $1',
      [targetEmail]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Demo account not initialized. Please run migration.' });
    }

    const user = result.rows[0];
    const token = generateToken(user.id, user.role);

    return res.json({
      message: `Signed in as Demo ${mode === 'admin' ? 'Administrator' : 'Student'}.`,
      token,
      user
    });
  } catch (error) {
    console.error('[Demo Login Error]:', error);
    return res.status(500).json({ error: 'Demo sign in failed.' });
  }
};

export const getMe = async (req, res) => {
  return res.json({ user: req.user });
};

export const updateProfile = async (req, res) => {
  try {
    const {
      full_name,
      college,
      degree,
      graduation_year,
      technical_skills,
      target_companies,
      target_roles,
      preparation_goals
    } = req.body;

    const result = await query(
      `UPDATE users
       SET full_name = COALESCE($1, full_name),
           college = COALESCE($2, college),
           degree = COALESCE($3, degree),
           graduation_year = COALESCE($4, graduation_year),
           technical_skills = COALESCE($5, technical_skills),
           target_companies = COALESCE($6, target_companies),
           target_roles = COALESCE($7, target_roles),
           preparation_goals = COALESCE($8, preparation_goals),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $9
       RETURNING id, full_name, email, college, degree, graduation_year, technical_skills, target_companies, target_roles, preparation_goals, role, updated_at`,
      [
        full_name,
        college,
        degree,
        graduation_year,
        technical_skills ? JSON.stringify(technical_skills) : null,
        target_companies ? JSON.stringify(target_companies) : null,
        target_roles ? JSON.stringify(target_roles) : null,
        preparation_goals,
        req.user.id
      ]
    );

    return res.json({
      message: 'Student profile updated successfully.',
      user: result.rows[0]
    });
  } catch (error) {
    console.error('[Update Profile Error]:', error);
    return res.status(500).json({ error: 'Failed to update profile.' });
  }
};
