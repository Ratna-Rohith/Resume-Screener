export const buildResumeAnalysisPrompt = (resumeText, jobDescription) => {
  return `You are an expert technical recruiter and AI talent screener.
Analyze the following Candidate Resume against the given Job Description carefully.

JOB DESCRIPTION:
"""
${jobDescription}
"""

CANDIDATE RESUME TEXT:
"""
${resumeText}
"""

Evaluate the candidate and return ONLY a single valid JSON object. Do not include markdown code block markers (such as \`\`\`json or \`\`\`), no introductory text, and no commentary outside the JSON object.

The JSON object MUST strictly adhere to this exact structure:
{
  "name": "Candidate Name (or Unknown if not found)",
  "email": "Email address (or empty string)",
  "phone": "Phone number (or empty string)",
  "overallScore": 85,
  "skillsScore": 90,
  "experienceScore": 80,
  "educationScore": 85,
  "projectScore": 85,
  "matchingSkills": ["Skill 1", "Skill 2"],
  "missingSkills": ["Missing Skill 1"],
  "additionalSkills": ["Bonus Skill 1"],
  "extractedSkills": ["Skill 1", "Skill 2", "Bonus Skill 1"],
  "experience": "Brief summary of work experience and years",
  "education": "Brief education summary",
  "projects": ["Project 1 summary", "Project 2 summary"],
  "certifications": ["Certification 1"],
  "strengths": ["Key strength 1", "Key strength 2"],
  "weaknesses": ["Key weakness or gap 1"],
  "recommendation": "Highly Recommended",
  "justification": "Detailed 2-3 sentence AI explanation of why candidate scored this way against the job description."
}

Rules for scoring:
- overallScore: integer from 0 to 100 representing overall suitability.
- recommendation MUST be exactly one of: "Highly Recommended", "Recommended", "Consider", or "Not Recommended".
- If score >= 80, recommendation should generally be "Highly Recommended".
- If score 60-79, recommendation should be "Recommended".
- If score 40-59, recommendation should be "Consider".
- If score < 40, recommendation should be "Not Recommended".
`;
};
