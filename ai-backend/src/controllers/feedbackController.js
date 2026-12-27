import { v4 as uuidv4 } from 'uuid';
import jwt from 'jsonwebtoken';
import { query } from '../config/db.js';

export const submitFeedback = async (req, res) => {
  try {
    const { rating, category, message, user_name, user_email, metadata } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Valid rating between 1 and 5 stars is required.' });
    }

    if (!message || message.trim().length < 5) {
      return res.status(400).json({ error: 'Please provide feedback comments (at least 5 characters).' });
    }

    let userId = null;
    let authorName = (user_name && user_name.trim()) || 'Candidate';
    let authorEmail = (user_email && user_email.trim()) || 'candidate@hiremate.ai';

    // Optional auth token extraction if present
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      try {
        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'ai_hiremate_jwt_secret_token_secure_2026');
        if (decoded?.userId) {
          userId = decoded.userId;
          const uRes = await query('SELECT full_name, email FROM users WHERE id = $1', [userId]);
          if (uRes.rows.length > 0) {
            authorName = uRes.rows[0].full_name || authorName;
            authorEmail = uRes.rows[0].email || authorEmail;
          }
        }
      } catch (tokenErr) {
        // Continue as unauthenticated guest
      }
    }

    const id = `fb-${Date.now()}-${uuidv4().substring(0, 6)}`;
    await query(
      `INSERT INTO feedbacks (id, user_id, user_name, user_email, rating, category, message, metadata, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'new')`,
      [
        id,
        userId,
        authorName,
        authorEmail,
        parseInt(rating, 10),
        category || 'General Experience',
        message.trim(),
        JSON.stringify(metadata || {})
      ]
    );

    return res.status(201).json({
      success: true,
      message: 'Thank you for your valuable feedback! It has been recorded in our platform database.',
      feedbackId: id
    });
  } catch (error) {
    console.error('[Feedback Submission Error]:', error);
    return res.status(500).json({ error: 'Failed to record feedback. Please try again.' });
  }
};
