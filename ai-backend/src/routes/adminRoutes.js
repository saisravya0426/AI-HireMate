import express from 'express';
import {
  getOverview,
  getAdminCompanies,
  addCompany,
  deleteCompany,
  getQuestionBank,
  addQuestion,
  getCandidates,
  getFeedbacks,
  updateFeedbackStatus,
  deleteFeedback
} from '../controllers/adminController.js';
import { authenticate, requireAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(authenticate);
router.use(requireAdmin);

router.get('/overview', getOverview);

// Companies & Recruitment Funnels
router.get('/companies', getAdminCompanies);
router.post('/companies', addCompany);
router.delete('/companies/:id', deleteCompany);

// Feedback Management
router.get('/feedbacks', getFeedbacks);
router.patch('/feedbacks/:id/status', updateFeedbackStatus);
router.delete('/feedbacks/:id', deleteFeedback);

// Question Bank & Candidates
router.get('/questions', getQuestionBank);
router.post('/questions', addQuestion);
router.get('/candidates', getCandidates);

export default router;
