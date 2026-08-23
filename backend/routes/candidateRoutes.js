import express from 'express';
import {
  getCandidates,
  getCandidateById,
  updateCandidateStatus,
} from '../controllers/candidateController.js';

const router = express.Router();

router.get('/', getCandidates);
router.get('/:id', getCandidateById);
router.patch('/:id/status', updateCandidateStatus);

export default router;
