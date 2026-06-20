import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import DashboardLayout from './components/DashboardLayout';
import Dashboard from './pages/Dashboard';
import RiskAssessment from './pages/RiskAssessment';
import PhishingGame from './pages/PhishingGame';
import UrlScanner from './pages/UrlScanner';
import QuizPage from './pages/QuizPage';
import AnalyticsPage from './pages/AnalyticsPage';
import ChatAssistant from './pages/ChatAssistant';
import PasswordChecker from './pages/PasswordChecker';

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Core Auth & Marketing routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* Locked dashboard routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="risk-assessment" element={<RiskAssessment />} />
          <Route path="phishing-game" element={<PhishingGame />} />
          <Route path="url-scanner" element={<UrlScanner />} />
          <Route path="password-checker" element={<PasswordChecker />} />
          <Route path="quiz" element={<QuizPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="chat" element={<ChatAssistant />} />
        </Route>

        {/* Fallback Redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
