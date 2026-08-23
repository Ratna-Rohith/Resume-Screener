import mongoose from 'mongoose';

const candidateSchema = new mongoose.Schema({
  screeningId: {
    type: mongoose.Schema.Types.Mixed, // Can be ObjectId or String ID for demo compatibility
    required: true,
    index: true,
  },
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    default: '',
  },
  phone: {
    type: String,
    default: '',
  },
  resumeFile: {
    type: String,
    default: '',
  },
  resumeText: {
    type: String,
    default: '',
  },
  extractedData: {
    type: Object,
    default: {
      skills: [],
      experience: '',
      education: '',
      projects: [],
      certifications: [],
    },
  },
  scores: {
    overallScore: { type: Number, default: 0 },
    skillsScore: { type: Number, default: 0 },
    experienceScore: { type: Number, default: 0 },
    educationScore: { type: Number, default: 0 },
    projectScore: { type: Number, default: 0 },
  },
  strengths: [{ type: String }],
  weaknesses: [{ type: String }],
  matchingSkills: [{ type: String }],
  missingSkills: [{ type: String }],
  recommendation: {
    type: String,
    enum: ['Highly Recommended', 'Recommended', 'Consider', 'Not Recommended'],
    default: 'Consider',
  },
  status: {
    type: String,
    enum: ['Shortlisted', 'Rejected', 'Under Review'],
    default: 'Under Review',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Candidate || mongoose.model('Candidate', candidateSchema);
