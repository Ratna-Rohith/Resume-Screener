import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import { connectDB, getDBStatus } from './config/db.js';
import screeningRoutes from './routes/screeningRoutes.js';
import candidateRoutes from './routes/candidateRoutes.js';
import analyticsRoutes from './routes/analyticsRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health & System Info API
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    appName: 'Smart Resume Screener API',
    timestamp: new Date(),
    databaseConnected: getDBStatus(),
    aiConfigured: Boolean(process.env.LLM_API_KEY || process.env.GEMINI_API_KEY),
  });
});

// API Routes
app.use('/api/screenings', screeningRoutes);
app.use('/api/candidates', candidateRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/resumes', uploadRoutes);

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error('[Server Error]:', err.stack);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
  });
});

app.listen(PORT, () => {
  console.log(`\n==================================================`);
  console.log(` 🚀 Smart Resume Screener Backend Server Running `);
  console.log(` 🌐 Server URL: http://localhost:${PORT}`);
  console.log(` 📊 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`==================================================\n`);
});
