import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ScreeningProvider } from './context/ScreeningContext';

import { LandingPage } from './pages/LandingPage';
import { Dashboard } from './pages/Dashboard';
import { CreateScreening } from './pages/CreateScreening';
import { CandidatesPage } from './pages/CandidatesPage';
import { CandidateDetail } from './pages/CandidateDetail';
import { ShortlistedPage } from './pages/ShortlistedPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { SettingsPage } from './pages/SettingsPage';

export default function App() {
  return (
    <ScreeningProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create-screening" element={<CreateScreening />} />
          <Route path="/candidates" element={<CandidatesPage />} />
          <Route path="/candidates/:id" element={<CandidateDetail />} />
          <Route path="/shortlisted" element={<ShortlistedPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Routes>
      </Router>
    </ScreeningProvider>
  );
}
