import express from 'express';
import {
  createScreening,
  getScreenings,
  getScreeningById,
} from '../controllers/screeningController.js';
import { uploadAndAnalyzeResumes } from '../controllers/uploadController.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.post('/', createScreening);
router.get('/', getScreenings);
router.get('/:id', getScreeningById);
router.post('/:id/analyze', upload.array('resumes', 10), (req, res, next) => {
  req.body.screeningId = req.params.id;
  uploadAndAnalyzeResumes(req, res, next);
});

export default router;
