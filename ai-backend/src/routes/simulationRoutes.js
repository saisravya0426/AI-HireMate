import express from 'express';
import multer from 'multer';
import {
  startSimulation,
  getActiveSession,
  getSessionById,
  getRoundData,
  regenerateRoundData,
  submitRound,
  handleResumeUpload,
  handleAdaptiveTurn,
  getFinalAnalysis,
  getMyHistory
} from '../controllers/simulationController.js';
import { authenticate } from '../middleware/authMiddleware.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB max
});

const router = express.Router();

router.use(authenticate);

router.post('/start', startSimulation);
router.get('/active', getActiveSession);
router.get('/history/my', getMyHistory);
router.get('/:sessionId', getSessionById);
router.get('/:sessionId/rounds/:roundId', getRoundData);
router.post('/:sessionId/rounds/:roundId/regenerate', regenerateRoundData);
router.post('/:sessionId/rounds/:roundId/resume', upload.single('resume'), handleResumeUpload);
router.post('/:sessionId/rounds/:roundId/adaptive-turn', handleAdaptiveTurn);
router.post('/:sessionId/rounds/:roundId/submit', submitRound);
router.get('/:sessionId/analysis', getFinalAnalysis);

export default router;
