import React from 'react';
import { Link } from 'react-router-dom';

function AdminDashboard({ isDarkMode }) {
  return (
    <div className="py-8">
      <h2 className={`text-4xl font-bold mb-8 text-center ${isDarkMode ? 'text-blue-400' : 'text-blue-700'}`}>
        Admin Dashboard
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link to="/admin/tests" className={`p-6 rounded-lg shadow-lg flex flex-col items-center justify-center text-center transition-transform transform hover:scale-105
          ${isDarkMode ? 'bg-gray-800 border-gray-700 text-gray-100' : 'bg-white border-blue-100 text-gray-900'}`}>
          <h3 className="text-2xl font-bold mt-4">Manage Tests</h3>
          <p className={`mt-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Add, edit, and delete mock tests.</p>
        </Link>

        <Link to="/admin/questions" className={`p-6 rounded-lg shadow-lg flex flex-col items-center justify-center text-center transition-transform transform hover:scale-105
          ${isDarkMode ? 'bg-gray-800 border-gray-700 text-gray-100' : 'bg-white border-blue-100 text-gray-900'}`}>
          <h3 className="text-2xl font-bold mt-4">Manage Questions</h3>
          <p className={`mt-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Create and update questions for each test.</p>
        </Link>
        
        {/* New link for Student Manager */}
        <Link to="/admin/students" className={`p-6 rounded-lg shadow-lg flex flex-col items-center justify-center text-center transition-transform transform hover:scale-105
          ${isDarkMode ? 'bg-gray-800 border-gray-700 text-gray-100' : 'bg-white border-blue-100 text-gray-900'}`}>
          <h3 className="text-2xl font-bold mt-4">Manage Students</h3>
          <p className={`mt-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>View details of all registered users.</p>
        </Link>

        <Link to="/admin/results" className={`p-6 rounded-lg shadow-lg flex flex-col items-center justify-center text-center transition-transform transform hover:scale-105
          ${isDarkMode ? 'bg-gray-800 border-gray-700 text-gray-100' : 'bg-white border-blue-100 text-gray-900'}`}>
          <h3 className="text-2xl font-bold mt-4">View Results</h3>
          <p className={`mt-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>View and export student test performance.</p>
        </Link>

        <Link to="/admin/feedback" className={`p-6 rounded-lg shadow-lg flex flex-col items-center justify-center text-center transition-transform transform hover:scale-105
          ${isDarkMode ? 'bg-gray-800 border-gray-700 text-gray-100' : 'bg-white border-blue-100 text-gray-900'}`}>
          <h3 className="text-2xl font-bold mt-4">View Feedback</h3>
          <p className={`mt-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Read student ratings and comments.</p>
        </Link>
      </div>
    </div>
  );
}

export default AdminDashboard;