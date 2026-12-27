import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config();

import authRoutes from './routes/authRoutes.js';
import companyRoutes from './routes/companyRoutes.js';
import simulationRoutes from './routes/simulationRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import feedbackRoutes from './routes/feedbackRoutes.js';
import { pool } from './config/db.js';
import { runCode } from './services/codeRunner.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: '*',
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health Check Endpoint
app.get('/health', async (req, res) => {
  try {
    const dbCheck = await pool.query('SELECT NOW()');
    return res.json({
      status: 'healthy',
      service: 'AI HireMate Core API',
      database: 'PostgreSQL Connected',
      timestamp: dbCheck.rows[0].now
    });
  } catch (error) {
    return res.status(500).json({
      status: 'degraded',
      service: 'AI HireMate Core API',
      database: 'Disconnected',
      error: error.message
    });
  }
});

// Real Code Runner Endpoint (Supports C++, C, Java, Python, JavaScript)
app.post('/api/coding/run', async (req, res) => {
  try {
    const { language, code, testCases } = req.body;
    const result = await runCode({ language, code, testCases });
    return res.json(result);
  } catch (err) {
    console.error('[Coding Runner Error]:', err);
    return res.status(500).json({
      success: false,
      score: 0,
      passed_count: 0,
      total_test_cases: (req.body.testCases || []).length,
      error: err.message,
      results: []
    });
  }
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/companies', companyRoutes);
app.use('/api/simulations', simulationRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/feedback', feedbackRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({
    name: 'AI HireMate API',
    tagline: 'Prepare Smarter. Practice Better. Get Hired.',
    version: '1.0.0',
    documentation: '/health'
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('[Unhandled Server Error]:', err);
  res.status(500).json({
    error: 'Internal server error occurred.',
    message: err.message
  });
});

app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🚀 AI HireMate Backend Server running on port ${PORT}`);
  console.log(`📡 Health endpoint: http://localhost:${PORT}/health`);
  console.log(`🗄️ PostgreSQL Database: ${process.env.DB_NAME || 'ai_hiremate'}`);
  console.log(`💻 Real Compilers: g++ (C++), gcc (C), javac (Java), python, node`);
  console.log(`=======================================================`);
});
