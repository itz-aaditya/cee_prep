import React from 'react';
import { useAuth } from '../auth/AuthContext';

function MyAccountSection({ isDarkMode }) {
  const { user } = useAuth();
  
  if (!user) {
    return (
      <div className="py-8 text-center">
        <h2 className={`text-4xl font-bold mb-4 ${isDarkMode ? 'text-red-400' : 'text-red-700'}`}>
          Access Denied
        </h2>
        <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          Please log in to view this page.
        </p>
      </div>
    );
  }

  return (
    <div className="py-8 text-center">
      <h2 className={`text-4xl font-bold mb-6 ${isDarkMode ? 'text-blue-400' : 'text-blue-700'}`}>
        Welcome, {user.username}!
      </h2>
      <div className={`p-8 rounded-lg shadow-xl w-full max-w-lg mx-auto
        ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <p className={`text-xl font-semibold mb-2 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>
          Account Details:
        </p>
        <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          Username: <span className="font-medium">{user.username}</span>
        </p>
        <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          Role: <span className="font-medium">{user.role}</span>
        </p>
        <p className={`mt-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          This is your personal account dashboard.
          You can view your test history and other details here.
        </p>
      </div>
    </div>
  );
}

export default MyAccountSection;