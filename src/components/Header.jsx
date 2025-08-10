import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext'; // Import useAuth

function Header({ isDarkMode, toggleDarkMode }) {
  const location = useLocation();
  const activeSection = location.pathname;
  const { user, logout } = useAuth(); // Get user and logout function from AuthContext

  const handleLogout = () => {
    logout();
    // Optionally redirect to home or login page after logout
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 flex flex-col sm:flex-row justify-between items-center py-4 px-6 sm:px-10 transition-colors duration-500
      ${isDarkMode ? 'bg-gray-800 border-b border-gray-700' : 'bg-white border-b border-gray-200'} shadow-md`}>
      <div className="flex items-center mb-4 sm:mb-0">
        <Link to="/">
          <span className={`text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-green-500`}>CEE Prep</span>
          <span className={`ml-3 text-xl font-semibold ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Nepal</span>
        </Link>
      </div>
      <nav className="flex flex-wrap justify-center sm:justify-end space-x-3 sm:space-x-6 items-center">
        <Link
          to="/"
          className={`px-5 py-2 rounded-full font-semibold text-lg transition duration-300 ease-in-out hover:bg-opacity-80 ${
            activeSection === '/'
              ? (isDarkMode ? 'bg-blue-600 text-white shadow-lg' : 'bg-blue-500 text-white shadow-lg')
              : (isDarkMode ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-200')
          }`}
        >
          Home
        </Link>
        <Link
          to="/mock-tests"
          className={`px-5 py-2 rounded-full font-semibold text-lg transition duration-300 ease-in-out hover:bg-opacity-80 ${
            activeSection === '/mock-tests'
              ? (isDarkMode ? 'bg-blue-600 text-white shadow-lg' : 'bg-blue-500 text-white shadow-lg')
              : (isDarkMode ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-200')
          }`}
        >
          Mock Tests
        </Link>
        {user ? ( // Show My Account or Logout if logged in
          <>
            <Link
              to="/my-account"
              className={`px-5 py-2 rounded-full font-semibold text-lg shadow-lg transition duration-300 ease-in-out
                ${isDarkMode ? 'bg-purple-600 text-white hover:bg-purple-500' : 'bg-purple-500 text-white hover:bg-purple-600'}`}
            >
              My Account
            </Link>
            {user.role === 'admin' && ( // Show Admin link only if user is admin
              <Link
                to="/admin"
                className={`px-5 py-2 rounded-full font-semibold text-lg shadow-lg transition duration-300 ease-in-out
                  ${isDarkMode ? 'bg-red-600 text-white hover:bg-red-500' : 'bg-red-500 text-white hover:bg-red-600'}`}
              >
                Admin
              </Link>
            )}
            <button
              onClick={handleLogout}
              className={`px-5 py-2 rounded-full font-medium shadow-lg transition duration-300 ease-in-out
                ${isDarkMode ? 'bg-gray-700 text-white hover:bg-gray-800' : 'bg-gray-700 text-white hover:bg-gray-800'}`}
            >
              Logout ({user.username})
            </button>
          </>
        ) : ( // Show Login if not logged in
          <Link
            to="/login"
            className={`px-5 py-2 rounded-full font-semibold text-lg shadow-lg transition duration-300 ease-in-out
              ${isDarkMode ? 'bg-blue-600 text-white hover:bg-blue-500' : 'bg-blue-500 text-white hover:bg-blue-600'}`}
          >
            Login
          </Link>
        )}
        <button
          onClick={toggleDarkMode}
          className={`px-5 py-2 rounded-full font-medium shadow-lg transition duration-300 ease-in-out flex items-center
            ${isDarkMode ? 'bg-yellow-500 text-gray-900 hover:bg-yellow-400' : 'bg-gray-700 text-white hover:bg-gray-800'}`}
        >
          <span className="mr-2 text-xl">{isDarkMode ? '☀️' : '🌙'}</span>
          <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
      </nav>
    </header>
  );
}

export default Header;