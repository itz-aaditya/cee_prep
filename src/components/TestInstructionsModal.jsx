import React from 'react';

const TestInstructionsModal = ({ show, onClose, onStart, isDarkMode, testDetails }) => {
  if (!show) {
    return null;
  }

  const { title, duration, negativeMarking } = testDetails;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-gray-900 opacity-75"></div>
      <div className={`relative w-full max-w-lg mx-auto rounded-lg shadow-xl p-8 transform transition-all duration-300
        ${isDarkMode ? 'bg-gray-800 text-gray-100' : 'bg-white text-gray-900'}`}>
        <h3 className={`text-3xl font-bold mb-4 text-center ${isDarkMode ? 'text-blue-400' : 'text-blue-700'}`}>
          Instructions for {title}
        </h3>
        <ul className="list-disc list-inside space-y-2 text-lg">
          <li>
            <span className="font-semibold">Duration:</span> {duration} minutes. The test will automatically submit when time is up.
          </li>
          <li>
            <span className="font-semibold">Negative Marking:</span> {negativeMarking ? 'Yes, for every incorrect answer.' : 'No negative marking.'}
          </li>
          <li>
            <span className="font-semibold">Navigation:</span> You can jump between sections and questions at any time.
          </li>
          <li>
            <span className="font-semibold">Review:</span> Use the "Mark for Review" button to flag questions you want to revisit.
          </li>
          <li>
            <span className="font-semibold">Submission:</span> Click "Submit Test" to finish the test manually.
          </li>
        </ul>
        <div className="flex justify-center mt-8 space-x-4">
          <button
            onClick={onClose}
            className={`px-6 py-3 rounded-md font-semibold text-lg transition duration-300 ease-in-out
              ${isDarkMode ? 'bg-gray-600 text-white hover:bg-gray-500' : 'bg-gray-500 text-white hover:bg-gray-600'}`}
          >
            Cancel
          </button>
          <button
            onClick={onStart}
            className={`px-6 py-3 rounded-md font-semibold text-lg transition duration-300 ease-in-out
              ${isDarkMode ? 'bg-green-600 text-white hover:bg-green-500' : 'bg-green-500 text-white hover:bg-green-600'}`}
          >
            Start Test
          </button>
        </div>
      </div>
    </div>
  );
};

export default TestInstructionsModal;