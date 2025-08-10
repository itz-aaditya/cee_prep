import React from 'react';
import { useAdminData } from '../contexts/AdminDataContext';
import { useNavigate } from 'react-router-dom';
import { CSVLink } from 'react-csv';

const FeedbackViewer = ({ isDarkMode }) => {
  const { testFeedback } = useAdminData();
  const navigate = useNavigate();

  if (testFeedback.length === 0) {
    return (
      <div className={`py-8 text-center ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>
        <h2 className="text-3xl font-bold mb-4">No feedback has been submitted yet.</h2>
        <button
          onClick={() => navigate('/admin')}
          className={`mt-4 px-6 py-3 rounded-lg font-semibold text-lg transition duration-300 ease-in-out
            ${isDarkMode ? 'bg-blue-600 text-white hover:bg-blue-500' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
        >
          Back to Admin Dashboard
        </button>
      </div>
    );
  }

  const getStarRating = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  const headers = [
    { label: "Test Title", key: "testTitle" },
    { label: "User", key: "user" },
    { label: "Date", key: "date" },
    { label: "Rating", key: "rating" },
    { label: "Feedback", key: "feedbackText" },
  ];

  return (
    <div className="py-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className={`text-4xl font-bold ${isDarkMode ? 'text-blue-400' : 'text-blue-700'}`}>
          Student Feedback
        </h2>
        <CSVLink data={testFeedback} headers={headers} filename={"student_feedback.csv"}
          className={`px-6 py-3 rounded-lg font-semibold text-lg transition duration-300 ease-in-out
            ${isDarkMode ? 'bg-green-600 text-white hover:bg-green-500' : 'bg-green-600 text-white hover:bg-green-700'}`}
        >
          Export to CSV
        </CSVLink>
      </div>

      <div className="space-y-6">
        {testFeedback.map((feedback) => (
          <div
            key={feedback.id}
            className={`p-6 rounded-lg shadow-lg ${isDarkMode ? 'bg-gray-800 border-gray-700 text-gray-100' : 'bg-white border-blue-100 text-gray-900'}`}>
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-xl font-semibold">
                {feedback.testTitle}
              </h3>
              <div className={`text-xl font-bold ${isDarkMode ? 'text-yellow-400' : 'text-yellow-500'}`}>
                {getStarRating(feedback.rating)}
              </div>
            </div>
            <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              by <span className="font-bold">{feedback.user}</span> on {new Date(feedback.date).toLocaleString()}
            </p>
            <p className={`mt-4 text-base ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>
              {feedback.feedbackText || 'No detailed feedback provided.'}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeedbackViewer;