import express from 'express';
import { uploadAndAnalyzeResumes } from '../controllers/uploadController.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.post('/upload', upload.array('resumes', 10), uploadAndAnalyzeResumes);

export default router;
