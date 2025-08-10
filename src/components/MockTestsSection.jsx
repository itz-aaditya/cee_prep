import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminData } from '../contexts/AdminDataContext'; // Import the hook

function MockTestsSection({ isDarkMode }) {
  const navigate = useNavigate();
  const { mockTests } = useAdminData(); // Get mockTests directly from the context

  // The component will now safely access mockTests from the context.
  const publishedTests = mockTests.filter(test => test.isPublished);

  const getTestStatus = (test) => {
    if (test.publishDate) {
      const publishTime = new Date(test.publishDate);
      const currentTime = new Date();
      if (currentTime < publishTime) {
        return {
          canTake: false,
          message: `Starts on ${publishTime.toLocaleString()}`,
        };
      }
    }
    return {
      canTake: true,
      message: 'Available Now',
    };
  };

  return (
    <div className="py-8">
      <h2 className={`text-4xl font-bold mb-8 text-center ${isDarkMode ? 'text-blue-400' : 'text-blue-700'}`}>
        Available Mock Tests
      </h2>
      {publishedTests.length === 0 ? (
        <div className={`p-8 text-center rounded-lg shadow-lg ${isDarkMode ? 'bg-gray-800 text-gray-300' : 'bg-white text-gray-600'}`}>
          <p className="text-xl">No mock tests are currently available. Please check back later!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {publishedTests.map((test) => {
            const { canTake, message } = getTestStatus(test);
            return (
              <div
                key={test.id}
                className={`p-6 rounded-lg shadow-lg flex flex-col sm:flex-row justify-between items-center
                  ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-blue-100'}`}
              >
                <div className="text-center sm:text-left mb-4 sm:mb-0">
                  <h3 className={`text-2xl font-semibold ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>{test.title}</h3>
                  <p className={`text-base ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    {test.questions} Questions | {test.duration} minutes
                  </p>
                  <p className={`mt-2 font-medium ${canTake ? 'text-green-500' : 'text-red-500'}`}>
                    {message}
                  </p>
                </div>
                <button
                  onClick={() => navigate(`/take-test/${test.id}`)}
                  disabled={!canTake}
                  className={`px-6 py-3 rounded-md font-semibold text-lg transition duration-300 ease-in-out
                    ${canTake
                      ? (isDarkMode ? 'bg-blue-600 text-white hover:bg-blue-500' : 'bg-blue-500 text-white hover:bg-blue-600')
                      : 'bg-gray-400 text-gray-600 cursor-not-allowed'
                    }`}
                >
                  Take Test
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default MockTestsSection;