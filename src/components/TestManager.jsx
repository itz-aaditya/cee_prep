import React, { useState } from 'react';
import { useAdminData } from '../contexts/AdminDataContext';

function TestManager({ isDarkMode }) {
  const { mockTests, addTest, updateTest, deleteTest } = useAdminData();
  const [showModal, setShowModal] = useState(false);
  const [editingTest, setEditingTest] = useState(null);
  const [testForm, setTestForm] = useState({
    title: '',
    questions: 0,
    duration: 0,
    status: 'Available',
    isPublished: false, // <-- ADD THIS LINE
    publishDate: '',   // <-- ADD THIS LINE
  });

  const handleOpenModal = (test = null) => {
    setEditingTest(test);
    if (test) {
      setTestForm({
        title: test.title,
        questions: test.questions,
        duration: test.duration,
        status: test.status,
        isPublished: test.isPublished || false, // <-- UPDATE THIS LINE
        publishDate: test.publishDate || '',   // <-- UPDATE THIS LINE
      });
    } else {
      setTestForm({
        title: '',
        questions: 0,
        duration: 0,
        status: 'Available',
        isPublished: false,
        publishDate: '',
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingTest(null);
    setTestForm({
      title: '',
      questions: 0,
      duration: 0,
      status: 'Available',
      isPublished: false,
      publishDate: '',
    });
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setTestForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingTest) {
      updateTest({ ...editingTest, ...testForm });
    } else {
      addTest(testForm);
    }
    handleCloseModal();
  };

  return (
    <div className="py-8">
      <h2 className={`text-4xl font-bold mb-6 text-center ${isDarkMode ? 'text-blue-400' : 'text-blue-700'}`}>
        Manage Mock Tests
      </h2>
      <div className="flex justify-end mb-6">
        <button
          onClick={() => handleOpenModal()}
          className={`px-6 py-3 rounded-md font-semibold text-lg transition duration-300 ease-in-out
            ${isDarkMode ? 'bg-green-600 text-white hover:bg-green-500' : 'bg-green-500 text-white hover:bg-green-600'}`}
        >
          Add New Test
        </button>
      </div>

      <div className="space-y-4">
        {mockTests.map(test => (
          <div key={test.id} className={`p-6 rounded-lg shadow-lg flex flex-col sm:flex-row justify-between items-center
            ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-blue-100'}`}>
            <div className="text-center sm:text-left mb-4 sm:mb-0">
              <h3 className={`text-2xl font-semibold ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>{test.title}</h3>
              <p className={`text-base ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                {test.questions} Questions | {test.duration} minutes | Status: {test.status}
              </p>
              <div className={`mt-2 text-sm font-medium ${test.isPublished ? 'text-green-500' : 'text-red-500'}`}>
                {test.isPublished ? `Published` : `Unpublished`}
                {test.publishDate && ` on ${new Date(test.publishDate).toLocaleString()}`}
              </div>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => handleOpenModal(test)}
                className={`px-4 py-2 rounded-md font-semibold text-base transition duration-300 ease-in-out
                  ${isDarkMode ? 'bg-yellow-600 text-white hover:bg-yellow-500' : 'bg-yellow-500 text-white hover:bg-yellow-600'}`}
              >
                Edit
              </button>
              <button
                onClick={() => deleteTest(test.id)}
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
              {editingTest ? 'Edit Test' : 'Add New Test'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="title" className={`block text-lg font-medium mb-2 ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                  Test Title
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={testForm.title}
                  onChange={handleChange}
                  className={`w-full p-3 rounded-md border ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-100 border-gray-300 text-gray-900'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                  required
                />
              </div>
              <div>
                <label htmlFor="questions" className={`block text-lg font-medium mb-2 ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                  Number of Questions
                </label>
                <input
                  type="number"
                  id="questions"
                  name="questions"
                  value={testForm.questions}
                  onChange={handleChange}
                  className={`w-full p-3 rounded-md border ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-100 border-gray-300 text-gray-900'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                  required
                />
              </div>
              <div>
                <label htmlFor="duration" className={`block text-lg font-medium mb-2 ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                  Duration (minutes)
                </label>
                <input
                  type="number"
                  id="duration"
                  name="duration"
                  value={testForm.duration}
                  onChange={handleChange}
                  className={`w-full p-3 rounded-md border ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-100 border-gray-300 text-gray-900'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                  required
                />
              </div>
              <div>
                <label htmlFor="status" className={`block text-lg font-medium mb-2 ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                  Status
                </label>
                <select
                  id="status"
                  name="status"
                  value={testForm.status}
                  onChange={handleChange}
                  className={`w-full p-3 rounded-md border ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-100 border-gray-300 text-gray-900'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                >
                  <option value="Available">Available</option>
                  <option value="Upcoming">Upcoming</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="isPublished"
                  name="isPublished"
                  checked={testForm.isPublished}
                  onChange={handleChange}
                  className="h-6 w-6 rounded text-blue-600"
                />
                <label htmlFor="isPublished" className={`text-lg font-medium ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                  Publish Test
                </label>
              </div>
              {testForm.isPublished && (
                <div>
                  <label htmlFor="publishDate" className={`block text-lg font-medium mb-2 ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                    Open Date/Time (Optional)
                  </label>
                  <input
                    type="datetime-local"
                    id="publishDate"
                    name="publishDate"
                    value={testForm.publishDate}
                    onChange={handleChange}
                    className={`w-full p-3 rounded-md border ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-100 border-gray-300 text-gray-900'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                  />
                </div>
              )}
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
                  {editingTest ? 'Update Test' : 'Add Test'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default TestManager;