import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminData } from '../contexts/AdminDataContext';
import { useAuth } from '../auth/AuthContext';

function ResultsSection({ results, isDarkMode, setReviewTestResults }) {
  const navigate = useNavigate();
  const { mockTestQuestions } = useAdminData();
  const { user } = useAuth();

  const handleReviewTest = () => {
    setReviewTestResults(results); // Pass the results to a state in App.jsx
    navigate('/review-test');
  };

  if (!results) {
    return (
      <div className={`py-8 text-center ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>
        <h2 className="text-3xl font-bold mb-4">No results found.</h2>
        <p className="text-lg">Please complete a test to see your results.</p>
        <button
          onClick={() => navigate('/mock-tests')}
          className={`mt-4 px-6 py-3 rounded-lg font-semibold text-lg transition duration-300 ease-in-out
            ${isDarkMode ? 'bg-blue-600 text-white hover:bg-blue-500' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
        >
          Go to Mock Tests
        </button>
      </div>
    );
  }

  return (
    <div className={`py-8`}>
      <h2 className={`text-4xl font-bold mb-4 text-center ${isDarkMode ? 'text-blue-400' : 'text-blue-700'}`}>
        Results for: {results.testDetails.title}
      </h2>
      <p className={`text-center text-lg mb-8 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
        Submitted by {results.user} on {new Date(results.date).toLocaleString()}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-center mb-10">
        <div className={`p-6 rounded-lg shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className={`text-2xl font-bold ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>Total Score</h3>
          <p className={`text-5xl font-extrabold mt-2 ${results.finalScore >= 0 ? (isDarkMode ? 'text-green-400' : 'text-green-600') : (isDarkMode ? 'text-red-400' : 'text-red-600')}`}>
            {results.finalScore}
          </p>
        </div>
        <div className={`p-6 rounded-lg shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className={`text-2xl font-bold ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>Correct Answers</h3>
          <p className={`text-5xl font-extrabold mt-2 ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>
            {results.correctAnswers}
          </p>
        </div>
        <div className={`p-6 rounded-lg shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className={`text-2xl font-bold ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>Incorrect Answers</h3>
          <p className={`text-5xl font-extrabold mt-2 ${isDarkMode ? 'text-red-400' : 'text-red-600'}`}>
            {results.incorrectAnswers}
          </p>
        </div>
        <div className={`p-6 rounded-lg shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className={`text-2xl font-bold ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>Unattempted</h3>
          <p className={`text-5xl font-extrabold mt-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            {results.unattemptedQuestions}
          </p>
        </div>
      </div>

      <div className={`p-6 rounded-lg shadow-lg mb-8 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-2xl font-bold mb-4 ${isDarkMode ? 'text-blue-400' : 'text-blue-700'}`}>
          Sectional Performance
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(results.sectionalScores).map(([category, scores]) => (
            <div key={category} className={`p-4 rounded-lg border ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
              <h4 className={`text-xl font-semibold mb-2 ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>{category}</h4>
              <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Correct: <span className="font-bold text-green-500">{scores.correct}</span></p>
              <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Incorrect: <span className="font-bold text-red-500">{scores.incorrect}</span></p>
              <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Score: <span className={`font-bold ${scores.score >= 0 ? 'text-green-500' : 'text-red-500'}`}>{scores.score}</span></p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center space-x-4">
        <button
          onClick={() => navigate('/mock-tests')}
          className={`px-6 py-3 rounded-lg font-semibold text-lg transition duration-300 ease-in-out
            ${isDarkMode ? 'bg-gray-600 text-white hover:bg-gray-500' : 'bg-gray-500 text-white hover:bg-gray-600'}`}
        >
          Back to Tests
        </button>
        <button
          onClick={handleReviewTest}
          className={`px-6 py-3 rounded-lg font-semibold text-lg transition duration-300 ease-in-out
            ${isDarkMode ? 'bg-blue-600 text-white hover:bg-blue-500' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
        >
          Review Test
        </button>
      </div>
    </div>
  );
}

export default ResultsSection;