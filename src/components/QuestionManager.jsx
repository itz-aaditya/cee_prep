import React, { useState } from 'react';
import { useAdminData } from '../contexts/AdminDataContext';

function QuestionManager({ isDarkMode }) {
  const { mockTestQuestions, mockTests, addQuestion, updateQuestion, deleteQuestion } = useAdminData();
  const [showModal, setShowModal] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null); // null for add, object for edit
  const [questionForm, setQuestionForm] = useState({
    testId: '', // To link to a specific test
    text: '',
    options: ['', '', '', ''],
    correctAnswer: 0, // Index of the correct option
  });

  const handleOpenModal = (question = null) => {
    setEditingQuestion(question);
    if (question) {
      setQuestionForm({
        testId: question.testId,
        text: question.text,
        options: question.options,
        correctAnswer: question.correctAnswer,
      });
    } else {
      setQuestionForm({
        testId: mockTests.length > 0 ? mockTests[0].id : '', // Default to first test if available
        text: '',
        options: ['', '', '', ''],
        correctAnswer: 0,
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingQuestion(null);
    setQuestionForm({
      testId: '',
      text: '',
      options: ['', '', '', ''],
      correctAnswer: 0,
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setQuestionForm(prev => ({ ...prev, [name]: value }));
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...questionForm.options];
    newOptions[index] = value;
    setQuestionForm(prev => ({ ...prev, options: newOptions }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingQuestion) {
      updateQuestion({ ...editingQuestion, ...questionForm, testId: parseInt(questionForm.testId), correctAnswer: parseInt(questionForm.correctAnswer) });
    } else {
      addQuestion({ ...questionForm, testId: parseInt(questionForm.testId), correctAnswer: parseInt(questionForm.correctAnswer) });
    }
    handleCloseModal();
  };

  return (
    <div className="py-8">
      <h2 className={`text-4xl font-bold mb-6 text-center ${isDarkMode ? 'text-blue-400' : 'text-blue-700'}`}>
        Manage Questions
      </h2>
      <div className="flex justify-end mb-6">
        <button
          onClick={() => handleOpenModal()}
          className={`px-6 py-3 rounded-md font-semibold text-lg transition duration-300 ease-in-out
            ${isDarkMode ? 'bg-green-600 text-white hover:bg-green-500' : 'bg-green-500 text-white hover:bg-green-600'}`}
        >
          Add New Question
        </button>
      </div>

      <div className="space-y-4">
        {mockTestQuestions.map(question => (
          <div key={question.id} className={`p-6 rounded-lg shadow-lg
            ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-purple-100'}`}>
            <h3 className={`text-xl font-semibold mb-2 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>
              Test ID: {question.testId} | Question {question.id}
            </h3>
            <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
              {question.text}
            </p>
            <ul className="list-disc list-inside text-sm mb-4">
              {question.options.map((option, index) => (
                <li key={index} className={index === question.correctAnswer ? 'font-bold text-green-500' : (isDarkMode ? 'text-gray-400' : 'text-gray-600')}>
                  {String.fromCharCode(65 + index)}. {option}
                </li>
              ))}
            </ul>
            <div className="flex space-x-3 justify-end">
              <button
                onClick={() => handleOpenModal(question)}
                className={`px-4 py-2 rounded-md font-semibold text-base transition duration-300 ease-in-out
                  ${isDarkMode ? 'bg-yellow-600 text-white hover:bg-yellow-500' : 'bg-yellow-500 text-white hover:bg-yellow-600'}`}
              >
                Edit
              </button>
              <button
                onClick={() => deleteQuestion(question.id)}
                className={`px-4 py-2 rounded-md font-semibold text-base transition duration-300 ease-in-out
                  ${isDarkMode ? 'bg-red-600 text-white hover:bg-red-500' : 'bg-red-500 text-white hover:bg-red-600'}`}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-gray-900 opacity-75"></div>
          <div className={`relative w-full max-w-lg mx-auto rounded-lg shadow-xl p-8 transform transition-all duration-300
            ${isDarkMode ? 'bg-gray-800 text-gray-100' : 'bg-white text-gray-900'}`}>
            <h3 className={`text-3xl font-bold mb-6 text-center ${isDarkMode ? 'text-blue-400' : 'text-blue-700'}`}>
              {editingQuestion ? 'Edit Question' : 'Add New Question'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="testId" className={`block text-lg font-medium mb-2 ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                  Associate with Test
                </label>
                <select
                  id="testId"
                  name="testId"
                  value={questionForm.testId}
                  onChange={handleChange}
                  className={`w-full p-3 rounded-md border ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-100 border-gray-300 text-gray-900'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                  required
                >
                  <option value="">Select a Test</option>
                  {mockTests.map(test => (
                    <option key={test.id} value={test.id}>
                      {test.title} (ID: {test.id})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="text" className={`block text-lg font-medium mb-2 ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                  Question Text
                </label>
                <textarea
                  id="text"
                  name="text"
                  value={questionForm.text}
                  onChange={handleChange}
                  rows="3"
                  className={`w-full p-3 rounded-md border ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-100 border-gray-300 text-gray-900'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                  required
                ></textarea>
              </div>
              {questionForm.options.map((option, index) => (
                <div key={index}>
                  <label htmlFor={`option-${index}`} className={`block text-lg font-medium mb-2 ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                    Option {String.fromCharCode(65 + index)}
                  </label>
                  <input
                    type="text"
                    id={`option-${index}`}
                    value={option}
                    onChange={(e) => handleOptionChange(index, e.target.value)}
                    className={`w-full p-3 rounded-md border ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-100 border-gray-300 text-gray-900'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                    required
                  />
                </div>
              ))}
              <div>
                <label htmlFor="correctAnswer" className={`block text-lg font-medium mb-2 ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                  Correct Answer (Option Index)
                </label>
                <select
                  id="correctAnswer"
                  name="correctAnswer"
                  value={questionForm.correctAnswer}
                  onChange={handleChange}
                  className={`w-full p-3 rounded-md border ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-100 border-gray-300 text-gray-900'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                  required
                >
                  {questionForm.options.map((_, index) => (
                    <option key={index} value={index}>
                      Option {String.fromCharCode(65 + index)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex justify-end space-x-4 mt-6">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className={`px-6 py-3 rounded-md font-semibold text-lg transition duration-300 ease-in-out
                    ${isDarkMode ? 'bg-gray-600 text-white hover:bg-gray-500' : 'bg-gray-500 text-white hover:bg-gray-600'}`}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`px-6 py-3 rounded-md font-semibold text-lg transition duration-300 ease-in-out
                    ${isDarkMode ? 'bg-blue-600 text-white hover:bg-blue-500' : 'bg-blue-500 text-white hover:bg-blue-600'}`}
                >
                  {editingQuestion ? 'Update Question' : 'Add Question'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default QuestionManager;