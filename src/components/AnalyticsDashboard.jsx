import React from 'react';
import { useAdminData } from '../contexts/AdminDataContext.jsx';
import { useResults } from '../contexts/ResultsContext.jsx';

function AnalyticsDashboard({ isDarkMode }) {
  // Get data from the Admin and Results contexts
  const { registeredUsers, mockTests } = useAdminData();
  const { allResults, loading } = useResults();

  const totalUsers = registeredUsers.length;
  const totalTests = mockTests.length;
  const totalResults = allResults.length;

  const averageScore = allResults.length > 0
    ? (allResults.reduce((sum, result) => sum + result.score, 0) / allResults.length).toFixed(1)
    : 0;

  return (
    <div className="py-8">
      <h2 className={`text-4xl font-bold mb-8 text-center ${isDarkMode ? 'text-blue-400' : 'text-blue-700'}`}>
        Analytics Dashboard
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        <div className={`p-6 rounded-lg shadow-lg text-center transition-transform transform hover:scale-105
          ${isDarkMode ? 'bg-gray-800 border-gray-700 text-gray-100' : 'bg-white border-blue-100 text-gray-900'}`}>
          <h3 className="text-2xl font-bold">Total Users</h3>
          <p className="mt-2 text-5xl font-extrabold">{totalUsers}</p>
        </div>

        <div className={`p-6 rounded-lg shadow-lg text-center transition-transform transform hover:scale-105
          ${isDarkMode ? 'bg-gray-800 border-gray-700 text-gray-100' : 'bg-white border-blue-100 text-gray-900'}`}>
          <h3 className="text-2xl font-bold">Total Tests</h3>
          <p className="mt-2 text-5xl font-extrabold">{totalTests}</p>
        </div>

        <div className={`p-6 rounded-lg shadow-lg text-center transition-transform transform hover:scale-105
          ${isDarkMode ? 'bg-gray-800 border-gray-700 text-gray-100' : 'bg-white border-blue-100 text-gray-900'}`}>
          <h3 className="text-2xl font-bold">Tests Taken</h3>
          <p className="mt-2 text-5xl font-extrabold">{totalResults}</p>
        </div>

        <div className={`p-6 rounded-lg shadow-lg text-center transition-transform transform hover:scale-105
          ${isDarkMode ? 'bg-gray-800 border-gray-700 text-gray-100' : 'bg-white border-blue-100 text-gray-900'}`}>
          <h3 className="text-2xl font-bold">Average Score</h3>
          <p className="mt-2 text-5xl font-extrabold">{averageScore}</p>
        </div>

      </div>
    </div>
  );
}

export default AnalyticsDashboard;
