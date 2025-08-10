import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminData } from '../contexts/AdminDataContext';

const categories = ['Physics', 'Chemistry', 'Botany', 'Zoology', 'MAT'];

function TestReviewSection({ results, isDarkMode }) {
  const navigate = useNavigate();
  const { mockTestQuestions } = useAdminData();

  const questions = mockTestQuestions.filter(q => q.testId === results?.testDetails.id);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  if (!results || !questions || questions.length === 0) {
    return (
      <div className={`py-8 text-center ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>
        <h2 className="text-3xl font-bold mb-4">No test results to review.</h2>
        <button
          onClick={() => navigate('/mock-tests')}
          className={`mt-4 px-6 py-3 rounded-lg font-semibold text-lg transition duration-300 ease-in-out
            ${isDarkMode ? 'bg-blue-600 text-white hover:bg-blue-500' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
        >
          Go to Mock Tests
        </button>
      </div>
    );
  }

  const getFilteredQuestions = (category) => {
    return questions.filter(q => q.category === category);
  };
  const filteredQuestions = getFilteredQuestions(activeCategory);
  const currentQuestion = filteredQuestions[currentQuestionIndex];
  const currentQuestionId = currentQuestion.id;
  const userAnswer = results.userAnswers[currentQuestionId];
  const isCorrect = userAnswer === currentQuestion.correctAnswer;

  const handleNextQuestion = () => {
    let nextIndex = currentQuestionIndex + 1;
    if (nextIndex >= filteredQuestions.length) {
      const currentCatIndex = categories.indexOf(activeCategory);
      const nextCatIndex = currentCatIndex + 1;
      if (nextCatIndex < categories.length) {
        setActiveCategory(categories[nextCatIndex]);
        setCurrentQuestionIndex(0);
      } else {
        // Loop back to the start if at the end of all questions
        setActiveCategory(categories[0]);
        setCurrentQuestionIndex(0);
      }
    } else {
      setCurrentQuestionIndex(nextIndex);
    }
  };

  const handlePreviousQuestion = () => {
    let prevIndex = currentQuestionIndex - 1;
    if (prevIndex < 0) {
      const currentCatIndex = categories.indexOf(activeCategory);
      const prevCatIndex = currentCatIndex - 1;
      if (prevCatIndex >= 0) {
        setActiveCategory(categories[prevCatIndex]);
        const prevQuestions = getFilteredQuestions(categories[prevCatIndex]);
        setCurrentQuestionIndex(prevQuestions.length - 1);
      } else {
        // Loop to the end if at the start of all questions
        setActiveCategory(categories[categories.length - 1]);
        const lastCatQuestions = getFilteredQuestions(categories[categories.length - 1]);
        setCurrentQuestionIndex(lastCatQuestions.length - 1);
      }
    } else {
      setCurrentQuestionIndex(prevIndex);
    }
  };

  const getQuestionCountByStatus = (status) => {
    return questions.filter(q => {
      const isAnswered = results.userAnswers.hasOwnProperty(q.id);
      if (status === 'Correct' && isAnswered && results.userAnswers[q.id] === q.correctAnswer) return true;
      if (status === 'Incorrect' && isAnswered && results.userAnswers[q.id] !== q.correctAnswer) return true;
      if (status === 'Unattempted' && !isAnswered) return true;
      return false;
    }).length;
  };

  const questionStatus = questions.reduce((acc, q) => {
    const isAnswered = results.userAnswers.hasOwnProperty(q.id);
    if (isAnswered) {
      acc[q.id] = results.userAnswers[q.id] === q.correctAnswer ? 'Correct' : 'Incorrect';
    } else {
      acc[q.id] = 'Unattempted';
    }
    return acc;
  }, {});

  const getButtonColor = (qId) => {
    const status = questionStatus[qId];
    if (status === 'Correct') return 'bg-green-500';
    if (status === 'Incorrect') return 'bg-red-500';
    return 'bg-gray-400';
  };

  // The 'isUnattempted' variable needs to be defined here.
  const isUnattempted = userAnswer === undefined;

  return (
    <div className="py-8 flex flex-col lg:flex-row gap-6">
      <div className={`w-full lg:w-3/4 p-8 rounded-lg shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="flex justify-between items-center mb-6">
          <h2 className={`text-4xl font-bold ${isDarkMode ? 'text-blue-400' : 'text-blue-700'}`}>
            Review: {results.testDetails.title}
          </h2>
          <button
            onClick={() => navigate('/results')}
            className={`px-4 py-2 rounded-md font-semibold transition-colors duration-200
              ${isDarkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
          >
            Back to Summary
          </button>
        </div>
        <div className="flex flex-wrap justify-between gap-2 mb-6">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setCurrentQuestionIndex(0);
              }}
              className={`px-4 py-2 rounded-md font-semibold transition-colors duration-200
                ${activeCategory === cat
                  ? (isDarkMode ? 'bg-blue-600 text-white' : 'bg-blue-500 text-white')
                  : (isDarkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-200 text-gray-700')}`}
            >
              {cat} ({getFilteredQuestions(cat).length})
            </button>
          ))}
        </div>
        <div className="mb-8">
          <p className={`text-xl font-semibold mb-4 ${isDarkMode ? 'text-gray-100' : 'text-gray-800'}`}>
            Question {currentQuestionIndex + 1} ({activeCategory}): <span className="font-normal">{currentQuestion.text}</span>
          </p>
          <div className="space-y-4">
            {currentQuestion.options.map((option, index) => {
              const isCorrectAnswer = index === currentQuestion.correctAnswer;
              const isUserAnswer = index === userAnswer;

              let labelClassName = 'p-3 rounded-md transition duration-200';
              if (isCorrectAnswer) {
                labelClassName += ` ${isDarkMode ? 'bg-green-700 text-white' : 'bg-green-100 text-green-800'} font-bold`;
              } else if (isUserAnswer) {
                labelClassName += ` ${isDarkMode ? 'bg-red-700 text-white' : 'bg-red-100 text-red-800'} font-bold`;
              } else {
                labelClassName += ` ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`;
              }

              return (
                <div key={index} className={labelClassName}>
                  <span className="ml-4 text-lg">{String.fromCharCode(65 + index)}. {option}</span>
                  {isCorrectAnswer && <span className="ml-4 text-sm">(Correct Answer)</span>}
                  {isUserAnswer && !isCorrectAnswer && <span className="ml-4 text-sm">(Your Answer)</span>}
                </div>
              );
            })}
          </div>
          <div className="mt-6 flex items-center">
            {isUnattempted ? (
              <span className={`text-xl font-bold ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Status: Unattempted
              </span>
            ) : isCorrect ? (
              <span className={`text-xl font-bold ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>
                Status: Correct
              </span>
            ) : (
              <span className={`text-xl font-bold ${isDarkMode ? 'text-red-400' : 'text-red-600'}`}>
                Status: Incorrect
              </span>
            )}
          </div>
        </div>
        <div className="flex justify-between mt-8">
          <button
            onClick={handlePreviousQuestion}
            className={`px-7 py-3 rounded-lg shadow-md font-semibold text-lg transition duration-300 ease-in-out
              ${isDarkMode ? 'bg-gray-600 text-white hover:bg-gray-500' : 'bg-gray-500 text-white hover:bg-gray-600'}`}
          >
            Previous
          </button>
          <button
            onClick={handleNextQuestion}
            className={`px-7 py-3 rounded-lg shadow-md font-semibold text-lg transition duration-300 ease-in-out
              ${isDarkMode ? 'bg-blue-600 text-white hover:bg-blue-500' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
          >
            Next
          </button>
        </div>
      </div>
      <div className={`w-full lg:w-1/4 p-6 rounded-lg shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-2xl font-bold mb-4 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>
          Question Status
        </h3>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="p-3 text-center rounded-md border-2 border-green-500">
            <p className={`text-3xl font-extrabold ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>
              {getQuestionCountByStatus('Correct')}
            </p>
            <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Correct</p>
          </div>
          <div className="p-3 text-center rounded-md border-2 border-red-500">
            <p className={`text-3xl font-extrabold ${isDarkMode ? 'text-red-400' : 'text-red-600'}`}>
              {getQuestionCountByStatus('Incorrect')}
            </p>
            <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Incorrect</p>
          </div>
          <div className="p-3 text-center rounded-md border-2 border-gray-500">
            <p className={`text-3xl font-extrabold ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {getQuestionCountByStatus('Unattempted')}
            </p>
            <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Unattempted</p>
          </div>
        </div>
        <h3 className={`text-2xl font-bold mb-4 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>
          Question Palette
        </h3>
        <div className="grid grid-cols-5 gap-3">
          {questions.map((q, index) => (
            <button
              key={q.id}
              onClick={() => {
                setActiveCategory(q.category);
                const newIndex = getFilteredQuestions(q.category).findIndex(fQ => fQ.id === q.id);
                if (newIndex !== -1) setCurrentQuestionIndex(newIndex);
              }}
              className={`w-10 h-10 flex items-center justify-center rounded-md text-white font-bold transition duration-150 ${getButtonColor(q.id)}`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TestReviewSection;