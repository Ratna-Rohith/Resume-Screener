import { extractTextFromPdf } from '../services/pdfService.js';
import { analyzeResumeWithAI } from '../services/aiService.js';
import {
  getScreeningByIdStore,
  createCandidateStore,
  createScreeningStore,
} from '../utils/store.js';

export const uploadAndAnalyzeResumes = async (req, res) => {
  try {
    const { screeningId, jobDescription, title } = req.body;
    const files = req.files;

    if (!files || files.length === 0) {
      return res.status(400).json({ error: 'No resume files uploaded.' });
    }

    let targetScreening;
    if (screeningId) {
      targetScreening = await getScreeningByIdStore(screeningId);
    }

    // If screening not provided or doesn't exist, create a new one on the fly
    if (!targetScreening) {
      const jdText = jobDescription || 'General Software Engineering Role requiring React, Node.js, and modern web application development skills.';
      const sTitle = title || `Screening Session ${new Date().toLocaleDateString()}`;
      targetScreening = await createScreeningStore({
        title: sTitle,
        jobDescription: jdText,
      });
    }

    const processedCandidates = [];

    for (const file of files) {
      console.log(`[Upload Controller] Processing file: ${file.originalname}`);
      
      // Step 1 & 2: Extract text from PDF buffer
      const resumeText = await extractTextFromPdf(file.buffer);

      // Step 3, 4, 5: AI analysis against Job Description
      const aiResult = await analyzeResumeWithAI(resumeText, targetScreening.jobDescription);

      // Automatic Shortlisting logic (overallScore >= 70 -> Shortlisted, < 40 -> Rejected, else Under Review)
      const overallScore = aiResult.overallScore || 0;
      let status = 'Under Review';
      if (overallScore >= 70) {
        status = 'Shortlisted';
      } else if (overallScore < 40) {
        status = 'Rejected';
      }

      // Step 6: Store Candidate in DB / Store
      const candidatePayload = {
        screeningId: targetScreening._id,
        name: aiResult.name || file.originalname.replace(/\.[^/.]+$/, '').replace(/_/g, ' '),
        email: aiResult.email || '',
        phone: aiResult.phone || '',
        resumeFile: file.originalname,
        resumeText: resumeText.slice(0, 3000), // store up to 3000 chars text preview
        extractedData: {
          skills: aiResult.extractedSkills || aiResult.matchingSkills || [],
          experience: aiResult.experience || '',
          education: aiResult.education || '',
          projects: aiResult.projects || [],
          certifications: aiResult.certifications || [],
        },
        scores: {
          overallScore: aiResult.overallScore || 0,
          skillsScore: aiResult.skillsScore || 0,
          experienceScore: aiResult.experienceScore || 0,
          educationScore: aiResult.educationScore || 0,
          projectScore: aiResult.projectScore || 0,
        },
        strengths: aiResult.strengths || [],
        weaknesses: aiResult.weaknesses || [],
        matchingSkills: aiResult.matchingSkills || [],
        missingSkills: aiResult.missingSkills || [],
        recommendation: aiResult.recommendation || 'Consider',
        justification: aiResult.justification || '',
        status,
      };

      const savedCandidate = await createCandidateStore(candidatePayload);
      processedCandidates.push(savedCandidate);
    }

    res.status(200).json({
      success: true,
      message: `Successfully processed and analyzed ${processedCandidates.length} resume(s).`,
      screening: targetScreening,
      data: processedCandidates,
    });
  } catch (error) {
    console.error('[Upload Controller Error]:', error);
    res.status(500).json({ error: error.message });
  }
};
