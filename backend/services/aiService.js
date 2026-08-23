import { GoogleGenerativeAI } from '@google/generative-ai';
import { buildResumeAnalysisPrompt } from '../utils/promptTemplates.js';

export const analyzeResumeWithAI = async (resumeText, jobDescription) => {
  const apiKey = process.env.LLM_API_KEY || process.env.GEMINI_API_KEY;
  const modelName = process.env.LLM_MODEL || 'gemini-1.5-flash';

  if (apiKey) {
    try {
      console.log(`[AI Service] Invoking LLM Model: ${modelName}`);
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: modelName });
      const prompt = buildResumeAnalysisPrompt(resumeText, jobDescription);
      
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const rawContent = response.text();
      if (rawContent) {
        const cleanedJson = cleanAndParseJson(rawContent);
        if (cleanedJson) {
          return cleanedJson;
        }
      }
    } catch (error) {
      console.error(`[AI Service] LLM API Call Error: ${error.message}. Falling back to heuristic engine.`);
    }
  } else {
    console.log('[AI Service] LLM_API_KEY not found. Using intelligent heuristic analysis fallback.');
  }

  // Heuristic AI Analysis Fallback Engine
  return generateHeuristicAnalysis(resumeText, jobDescription);
};

function cleanAndParseJson(rawText) {
  try {
    let cleanText = rawText.trim();
    if (cleanText.startsWith('```json')) {
      cleanText = cleanText.replace(/^```json\s*/, '').replace(/\s*```$/, '');
    } else if (cleanText.startsWith('```')) {
      cleanText = cleanText.replace(/^```\s*/, '').replace(/\s*```$/, '');
    }
    return JSON.parse(cleanText);
  } catch (e) {
    console.error('[AI Service] JSON Parse error from raw LLM output:', e.message);
    return null;
  }
}

// Intelligent Heuristic Analysis Engine
function generateHeuristicAnalysis(resumeText, jobDescription) {
  const textLower = resumeText.toLowerCase();
  const jdLower = jobDescription.toLowerCase();

  // Common technical skills to check
  const skillBank = [
    'react', 'react.js', 'node', 'node.js', 'express', 'express.js', 'mongodb', 'mongoose',
    'javascript', 'typescript', 'tailwind', 'tailwind css', 'css', 'html', 'git', 'docker',
    'kubernetes', 'aws', 'rest api', 'graphql', 'python', 'java', 'sql', 'postgresql',
    'redux', 'next.js', 'jest', 'ci/cd', 'figma', 'agile'
  ];

  const extractedSkills = skillBank.filter(skill => textLower.includes(skill.toLowerCase()));
  const requiredSkills = skillBank.filter(skill => jdLower.includes(skill.toLowerCase()));

  const matchingSkills = extractedSkills.filter(skill => requiredSkills.includes(skill));
  const missingSkills = requiredSkills.filter(skill => !extractedSkills.includes(skill));
  const additionalSkills = extractedSkills.filter(skill => !requiredSkills.includes(skill));

  // Compute sub-scores
  const skillRatio = requiredSkills.length > 0 ? matchingSkills.length / requiredSkills.length : 0.8;
  const skillsScore = Math.min(100, Math.round(skillRatio * 100 * 0.9 + 10));

  // Experience heuristic (look for numbers + years)
  let expYears = 2;
  const expMatch = textLower.match(/(\d+)\+?\s*years?/);
  if (expMatch && expMatch[1]) {
    expYears = parseInt(expMatch[1], 10);
  }
  const experienceScore = Math.min(100, Math.max(30, expYears * 15));

  // Education score
  let educationScore = 70;
  if (textLower.includes('b.s') || textLower.includes('bachelor') || textLower.includes('master') || textLower.includes('m.s')) {
    educationScore = 85;
  }

  // Project score
  const projectScore = textLower.includes('project') || textLower.includes('developed') || textLower.includes('built') ? 85 : 65;

  // Weighted Overall Score
  const overallScore = Math.round(
    skillsScore * 0.4 +
    experienceScore * 0.3 +
    educationScore * 0.15 +
    projectScore * 0.15
  );

  let recommendation = 'Consider';
  if (overallScore >= 80) recommendation = 'Highly Recommended';
  else if (overallScore >= 60) recommendation = 'Recommended';
  else if (overallScore < 40) recommendation = 'Not Recommended';

  // Extract contact info heuristic
  const emailMatch = resumeText.match(/([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)/);
  const phoneMatch = resumeText.match(/(\+?\d[\d\s\-\(\)]{8,}\d)/);
  const nameMatch = resumeText.split('\n')[0].replace(/[^a-zA-Z\s]/g, '').trim();

  const name = nameMatch && nameMatch.length > 2 && nameMatch.length < 30 ? nameMatch : 'Candidate';
  const email = emailMatch ? emailMatch[1] : '';
  const phone = phoneMatch ? phoneMatch[1] : '';

  return {
    name,
    email,
    phone,
    overallScore,
    skillsScore,
    experienceScore,
    educationScore,
    projectScore,
    matchingSkills: matchingSkills.map(capitalize),
    missingSkills: missingSkills.map(capitalize),
    additionalSkills: additionalSkills.map(capitalize),
    extractedSkills: extractedSkills.map(capitalize),
    experience: `${expYears}+ years of technical development experience.`,
    education: educationScore > 75 ? 'Degree in Technical/Scientific Field' : 'General Technical Education',
    projects: ['Demonstrated projects in software engineering and web applications'],
    certifications: [],
    strengths: [
      `Demonstrates matching skills in ${matchingSkills.slice(0, 3).map(capitalize).join(', ') || 'core domains'}.`,
      `Extracted ${extractedSkills.length} key technical competencies matching job context.`
    ],
    weaknesses: missingSkills.length > 0 ? [
      `Lacks explicit mention of: ${missingSkills.slice(0, 3).map(capitalize).join(', ')}.`
    ] : ['No major missing skills identified.'],
    recommendation,
    justification: `Candidate scored ${overallScore}/100. ${recommendation} based on ${matchingSkills.length} matching core skills and ${expYears} years relevant experience against job requirements.`,
  };
}

function capitalize(str) {
  if (!str) return '';
  return str.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}
