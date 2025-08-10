// src/components/FeedbackModal.jsx

import React, { useState } from 'react';

const FeedbackModal = ({ show, onClose, onSubmit, isDarkMode }) => {
  const [rating, setRating] = useState(0);
  const [feedbackText, setFeedbackText] = useState('');

  const handleRatingChange = (newRating) => {
    setRating(newRating);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ rating, feedbackText });
    setRating(0);
    setFeedbackText('');
  };

  if (!show) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-gray-900 opacity-75"></div>
      <div className={`relative w-full max-w-md mx-auto rounded-lg shadow-xl p-8 transform transition-all duration-300
        ${isDarkMode ? 'bg-gray-800 text-gray-100' : 'bg-white text-gray-900'}`}>
        <h3 className={`text-2xl font-bold mb-4 text-center ${isDarkMode ? 'text-blue-400' : 'text-blue-700'}`}>
          Rate Your Experience
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex justify-center text-3xl space-x-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                onClick={() => handleRatingChange(star)}
                className={`cursor-pointer transition-colors duration-200
                  ${star <= rating ? 'text-yellow-400' : (isDarkMode ? 'text-gray-600' : 'text-gray-300')}`}
              >
                ★
              </span>
            ))}
          </div>
          <div>
            <label htmlFor="feedback" className={`block text-lg font-medium mb-2 ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>
              Feedback (optional)
            </label>
            <textarea
              id="feedback"
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              rows="4"
              className={`w-full p-3 rounded-md border ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-100 border-gray-300 text-gray-900'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
            ></textarea>
          </div>
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={onClose}
              className={`px-6 py-3 rounded-md font-semibold text-lg transition duration-300 ease-in-out
                ${isDarkMode ? 'bg-gray-600 text-white hover:bg-gray-500' : 'bg-gray-500 text-white hover:bg-gray-600'}`}
            >
              Skip
            </button>
            <button
              type="submit"
              className={`px-6 py-3 rounded-md font-semibold text-lg transition duration-300 ease-in-out
                ${isDarkMode ? 'bg-blue-600 text-white hover:bg-blue-500' : 'bg-blue-500 text-white hover:bg-blue-600'}`}
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FeedbackModal;