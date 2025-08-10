import React from 'react';
import { useAuth } from '../auth/AuthContext.jsx';
import { useResults } from '../contexts/ResultsContext.jsx';

function MyProgress({ isDarkMode }) {
  // Get the current user from the AuthContext
  const { user } = useAuth();
  // Get the results data and loading state from the new ResultsContext
  const { getResultsForUser, loading } = useResults();

  if (loading) {
    return <p className="text-center mt-8">Loading progress...</p>;
  }

  // Filter results for the currently logged-in user
  const userResults = getResultsForUser(user.id);

  return (
    <div className="py-8">
      <h2 className={`text-4xl font-bold mb-8 text-center ${isDarkMode ? 'text-blue-400' : 'text-blue-700'}`}>
        My Progress
      </h2>
      {userResults.length === 0 ? (
        <p className={`text-center text-xl ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          You haven't completed any tests yet.
        </p>
      ) : (
        <div className="space-y-6">
          {userResults.map((result) => (
            <div
              key={result.id}
              className={`p-6 rounded-lg shadow-lg flex flex-col sm:flex-row justify-between items-center
                ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-blue-100'}`}
            >
              <div>
                <h3 className={`text-2xl font-semibold ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>{result.testTitle}</h3>
                <p className={`mt-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Score: {result.score} / {result.totalQuestions}
                </p>
                <p className={`mt-1 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Date: {new Date(result.date).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyProgress;
