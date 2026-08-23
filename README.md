# Smart Resume Screener 🚀

**Smart Resume Screener** is an AI-powered recruitment platform built with a **100% Pure JavaScript Full-Stack (React.js + Node.js/Express + MongoDB)**. It allows recruiters to upload PDF resumes, enter job descriptions, extract structured candidate data via LLM AI models, rank applicants with similarity scores (0–100), auto-shortlist top matches, and view in-depth recruitment analytics.

---

## 🏗️ Architecture & Data Flow Diagram

```mermaid
flowchart TD
    subgraph Client ["Frontend (React.js + Tailwind CSS)"]
        UI[Recruiter Dashboard UI]
        UploadForm[Multi-PDF Drag & Drop Uploader]
        ProgressModal[Animated Stage Visualizer]
        CandidatesView[Ranked Candidates & Filters]
    end

    subgraph Server ["Backend (Node.js + Express.js)"]
        UploadController[Upload Controller]
        PDFService[PDF Parsing Service - pdf-parse]
        AIService[AI Service Engine - Gemini LLM]
        StoreRepo[Dual-Mode Storage Repository]
    end

    subgraph DataAI ["External Services & Database"]
        LLM[Google Gemini LLM API / Heuristic Engine]
        MongoDB[(MongoDB Atlas / Mongoose Schema)]
    end

    UI -->|Create Session & Upload PDFs| UploadForm
    UploadForm -->|POST /api/resumes/upload| UploadController
    UploadController --> ProgressModal
    UploadController -->|Extract Text| PDFService
    PDFService -->|Raw Resume Text| AIService
    AIService -->|Send Prompt + JD + Resume| LLM
    LLM -->|Strict JSON Response| AIService
    AIService -->|Parsed Candidate Schema| StoreRepo
    StoreRepo -->|Persist Candidate & Scores| MongoDB
    StoreRepo -->|Return Candidate JSON| UI
    UI -->|Render Ranked Table & Details| CandidatesView
```

---

## 🌟 Key Features

1. **Multi-PDF Resume Processing**: Upload multiple candidate PDF or plain text resumes concurrently.
2. **LLM AI-Powered Analysis**: Configurable integration with Google Gemini (or custom LLM API) for candidate scoring, skill extraction, and AI-generated justification.
3. **Structured Resume Extraction**: Automatically extracts Candidate Name, Email, Phone, Skills, Work Experience, Education, Projects, and Certifications.
4. **Semantic Job Matching (0–100 Score)**: Evaluates candidates across:
   - Skills Match
   - Experience Match
   - Education Match
   - Project Relevance
   - Keyword Coverage & Semantic Relevance
5. **Automated Shortlisting**: Candidates scoring **70 or above** are automatically tagged as `Shortlisted`. Recruiters can manually adjust candidate statuses (`Shortlisted`, `Under Review`, `Rejected`).
6. **Candidate Ranking Leaderboard**: Ranked table sorting candidates from highest match score to lowest, featuring real-time search, filters (score range, recommendation, status), and column sorting.
7. **Detailed Candidate Profiles**: Deep profile view highlighting matching skills, missing skills, additional skills, candidate strengths/gaps, AI justification, and full resume document viewer.
8. **Interactive Recruitment Analytics**: Visualize candidate score distributions, status ratios, top missing skills in applicant pools, and candidate score bell curves.
9. **Dark Theme Glassmorphism UI**: High-end AI SaaS aesthetic with glowing purple/blue gradients, glassmorphism cards, dynamic progress modals, and micro-animations.

---

## 🤖 LLM Prompt Engineering & System Prompt

The application utilizes a specialized, structured JSON prompt template located in `backend/utils/promptTemplates.js`. The prompt forces the LLM to act as an expert technical recruiter and output **only clean JSON** without markdown wrap or conversational filler.

### System Prompt Template

```text
You are an expert technical recruiter and AI talent screener.
Analyze the following Candidate Resume against the given Job Description carefully.

JOB DESCRIPTION:
"""
{JOB_DESCRIPTION_TEXT}
"""

CANDIDATE RESUME TEXT:
"""
{CANDIDATE_RESUME_TEXT}
"""

Evaluate the candidate and return ONLY a single valid JSON object. Do not include markdown code block markers (such as ```json or ```), no introductory text, and no commentary outside the JSON object.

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
```

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React.js 18 (Vite)
- **Language**: JavaScript (ES6+ / JSX) — *Strictly NO TypeScript used*
- **Styling**: Tailwind CSS with custom glassmorphism design system
- **Icons**: Lucide React
- **Routing**: React Router DOM v6
- **HTTP Client**: Axios
- **Charts**: Recharts

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database & ODM**: MongoDB Atlas / Mongoose (with dual-mode in-memory seed fallback)
- **File Upload**: Multer
- **PDF Extraction**: `pdf-parse`
- **AI Integration**: `@google/generative-ai` (Google Gemini API)

---

## 📁 Folder & Code Structure

```text
smart-resume-screener/
├── backend/
│   ├── config/
│   │   └── db.js                 # Mongoose connection & fallback handler
│   ├── controllers/
│   │   ├── screeningController.js # Session endpoints
│   │   ├── candidateController.js # Query, ranking & status update controllers
│   │   ├── analyticsController.js # Metrics & skill distribution calculation
│   │   └── uploadController.js    # PDF parsing & AI analysis pipeline controller
│   ├── middleware/
│   │   └── uploadMiddleware.js   # Multer file upload setup for PDFs
│   ├── models/
│   │   ├── Screening.js          # Mongoose schema for Job Description
│   │   └── Candidate.js          # Mongoose schema for candidate evaluation & scores
│   ├── routes/
│   │   ├── screeningRoutes.js    # /api/screenings endpoints
│   │   ├── candidateRoutes.js    # /api/candidates endpoints
│   │   ├── analyticsRoutes.js    # /api/analytics endpoints
│   │   └── uploadRoutes.js       # /api/resumes/upload endpoint
│   ├── services/
│   │   ├── aiService.js          # Gemini API integration & heuristic scoring fallback
│   │   └── pdfService.js         # PDF text parsing using pdf-parse
│   ├── utils/
│   │   ├── promptTemplates.js    # Structured JSON prompt engineering for LLM
│   │   ├── store.js              # Repository pattern supporting Mongo & memory storage
│   │   └── demoData.js           # 5 Realistic sample candidates and sample JDs
│   ├── uploads/                  # Temporary upload buffer folder
│   ├── .env.example              # Environment variables template
│   ├── server.js                 # Express server entry point
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx        # Landing page header
│   │   │   ├── Sidebar.jsx       # Recruiter dashboard sidebar navigation
│   │   │   ├── StatCard.jsx      # Glassmorphism metric cards
│   │   │   ├── ScoreBadge.jsx    # Color-coded match score badges
│   │   │   ├── ProcessingModal.jsx# Multi-stage animated processing modal
│   │   │   ├── ResumeViewer.jsx  # Resume plain text preview modal
│   │   │   └── CandidateTable.jsx# Ranked candidates table with search & filters
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx   # Hero section, How It Works, Features, Benefits, Tech Stack
│   │   │   ├── Dashboard.jsx     # Recruiter overview, score distribution & top candidates
│   │   │   ├── CreateScreening.jsx# Job Description input & drag-and-drop PDF uploader
│   │   │   ├── CandidatesPage.jsx# Ranked candidate management page
│   │   │   ├── CandidateDetail.jsx# Detailed score breakdown, skills & AI justification
│   │   │   ├── ShortlistedPage.jsx# Filter view for shortlisted talent (Score >= 70)
│   │   │   ├── AnalyticsPage.jsx # Skill frequency charts & score distributions
│   │   │   └── SettingsPage.jsx  # System health status & DB config
│   │   ├── context/
│   │   │   └── ScreeningContext.jsx# React Context for global state
│   │   ├── services/
│   │   │   └── api.js            # Axios backend API client
│   │   ├── utils/
│   │   │   └── formatters.js     # Color styles, score categories & date formatters
│   │   ├── App.jsx               # React Router layout
│   │   ├── index.css             # Tailwind CSS & glassmorphism utilities
│   │   └── main.jsx              # React mounting entry point
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
├── .gitignore
└── README.md
```

---

## ⚡ Quick Start & Installation

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/smart_screener
LLM_API_KEY=your_google_gemini_api_key
LLM_MODEL=gemini-1.5-flash
```

Start the backend server:
```bash
npm run dev
```

### 2. Frontend Setup

In a new terminal window:
```bash
cd frontend
npm install
npm run dev
```
Open your browser at `http://localhost:3000`.

---

## 📡 REST API Documentation

### Screenings
- **`POST /api/screenings`**: Create a new screening session (`title`, `jobDescription`).
- **`GET /api/screenings`**: List all screening sessions.
- **`GET /api/screenings/:id`**: Get details of a specific screening session.

### Resume Upload & AI Analysis
- **`POST /api/resumes/upload`**: Upload multi-part PDF resumes (`resumes`), extract text, compare against Job Description using LLM AI, score, and store candidate profiles.

### Candidates
- **`GET /api/candidates`**: Get ranked list of candidates (supports `search`, `status`, `recommendation`, `screeningId`).
- **`GET /api/candidates/:id`**: Get full AI analysis profile of a single candidate.
- **`PATCH /api/candidates/:id/status`**: Update candidate status (`Shortlisted`, `Rejected`, `Under Review`).

### Analytics
- **`GET /api/analytics`**: Fetch aggregate recruitment metrics, score distributions, common skills, and missing skills.

---

## 📄 License

This project is open source and available under the MIT License.
