import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import HomeSection from './components/HomeSection.jsx';
import MockTestsSection from './components/MockTestsSection.jsx';
import TakeTestSection from './components/TakeTestSection.jsx';
import ResultsSection from './components/ResultsSection.jsx';
import TestReviewSection from './components/TestReviewSection.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import AdminDashboard from './components/AdminDashboard.jsx';
import TestManager from './components/TestManager.jsx';
import QuestionManager from './components/QuestionManager.jsx';
import StudentManager from './components/StudentManager.jsx';
import LoginPage from './components/LoginPage.jsx';
import RegisterPage from './components/RegisterPage.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import MyAccountSection from './components/MyAccountSection.jsx';
import ResultsViewer from './components/ResultsViewer.jsx';
import FeedbackViewer from './components/FeedbackViewer.jsx';
import MyProgress from './components/MyProgress.jsx';
import AnalyticsDashboard from './components/AnalyticsDashboard.jsx';
import { AdminDataProvider } from './contexts/AdminDataContext.jsx';
import { AuthProvider } from './auth/AuthContext.jsx';
import { ResultsProvider } from './contexts/ResultsContext.jsx';

// This is the component that uses the hooks and renders the rest of the app.
// We've moved all providers out of this component for better clarity.
function AppWithProviders() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [testAnswers, setTestAnswers] = useState({});
  const [testResults, setTestResults] = useState(null);
  const [reviewTestResults, setReviewTestResults] = useState(null);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div
      className={`min-h-screen flex flex-col items-center py-10 px-4 sm:px-6 lg:px-8 font-inter relative transition-colors duration-500
          ${isDarkMode ? 'bg-gray-950 text-gray-100' : 'bg-gray-100 text-gray-900'}`}
    >
      <div className={`relative z-10 w-full h-full p-8 rounded-lg shadow-xl transition-colors duration-500
          ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>

        <Header
          isDarkMode={isDarkMode}
          toggleDarkMode={toggleDarkMode}
        />

        <main className="min-h-[60vh] pt-24">
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={<HomeSection isDarkMode={isDarkMode} />} />
              <Route path="/mock-tests" element={<ProtectedRoute><MockTestsSection isDarkMode={isDarkMode} /></ProtectedRoute>} />
              <Route
                path="/take-test/:testId"
                element={
                  <ProtectedRoute>
                    <TakeTestSection
                      isDarkMode={isDarkMode}
                      setTestResults={setTestResults}
                      testAnswers={testAnswers}
                      setTestAnswers={setTestAnswers}
                    />
                  </ProtectedRoute>
                }
              />
              <Route path="/results" element={<ProtectedRoute><ResultsSection results={testResults} isDarkMode={isDarkMode} setReviewTestResults={setReviewTestResults} /></ProtectedRoute>} />
              <Route path="/review-test" element={<ProtectedRoute><TestReviewSection results={reviewTestResults} isDarkMode={isDarkMode} /></ProtectedRoute>} />
              <Route path="/my-account" element={<ProtectedRoute><MyAccountSection isDarkMode={isDarkMode} /></ProtectedRoute>} />
              <Route path="/my-progress" element={<ProtectedRoute><MyProgress isDarkMode={isDarkMode} /></ProtectedRoute>} />
              <Route path="/login" element={<LoginPage isDarkMode={isDarkMode} />} />
              <Route path="/register" element={<RegisterPage isDarkMode={isDarkMode} />} />
              <Route path="/admin" element={<ProtectedRoute adminOnly={true}><AdminDashboard isDarkMode={isDarkMode} /></ProtectedRoute>} />
              <Route path="/admin/tests" element={<ProtectedRoute adminOnly={true}><TestManager isDarkMode={isDarkMode} /></ProtectedRoute>} />
              <Route path="/admin/questions" element={<ProtectedRoute adminOnly={true}><QuestionManager isDarkMode={isDarkMode} /></ProtectedRoute>} />
              <Route path="/admin/students" element={<ProtectedRoute adminOnly={true}><StudentManager isDarkMode={isDarkMode} /></ProtectedRoute>} />
              <Route path="/admin/results" element={<ProtectedRoute adminOnly={true}><ResultsViewer isDarkMode={isDarkMode} /></ProtectedRoute>} />
              <Route path="/admin/feedback" element={<ProtectedRoute adminOnly={true}><FeedbackViewer isDarkMode={isDarkMode} /></ProtectedRoute>} />
              <Route path="/admin/analytics" element={<ProtectedRoute adminOnly={true}><AnalyticsDashboard isDarkMode={isDarkMode} /></ProtectedRoute>} />
            </Routes>
          </ErrorBoundary>
        </main>

        <Footer isDarkMode={isDarkMode} />
      </div>
    </div>
  );
}

// The root App component correctly nests the providers.
// This ensures that all components have access to the necessary data.
function App() {
  return (
    <Router>
      <AdminDataProvider>
        <AuthProvider>
          <ResultsProvider>
            <AppWithProviders />
          </ResultsProvider>
        </AuthProvider>
      </AdminDataProvider>
    </Router>
  );
}

export default App;
