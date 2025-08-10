import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAdminData } from '../contexts/AdminDataContext';
import { useAuth } from '../auth/AuthContext';
import FeedbackModal from './FeedbackModal';
import TestInstructionsModal from './TestInstructionsModal'; // Import new modal

const categories = ['Physics', 'Chemistry', 'Botany', 'Zoology', 'MAT'];

function TakeTestSection({ isDarkMode, setTestResults, testAnswers, setTestAnswers }) {
  const { testId } = useParams();
  const navigate = useNavigate();
  const { mockTests, mockTestQuestions, addStudentResult, addTestFeedback } = useAdminData();
  const { user } = useAuth();

  const test = mockTests.find(t => t.id === parseInt(testId));
  const questions = mockTestQuestions.filter(q => q.testId === parseInt(testId));

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(test ? test.duration * 60 : 0);
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [markedForReview, setMarkedForReview] = useState({});
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [showInstructionsModal, setShowInstructionsModal] = useState(true);

  const questionStatus = useMemo(() => {
    return questions.reduce((acc, q) => {
      let status = 'Unattempted';
      const isAnswered = testAnswers.hasOwnProperty(q.id);
      const isReviewed = markedForReview.hasOwnProperty(q.id);

      if (isAnswered && isReviewed) {
        status = 'Answered & Reviewed';
      } else if (isAnswered) {
        status = 'Answered';
      } else if (isReviewed) {
        status = 'Marked for Review';
      }

      acc[q.id] = { status, category: q.category };
      return acc;
    }, {});
  }, [questions, testAnswers, markedForReview]);

  const getFilteredQuestions = (category) => {
    return questions.filter(q => q.category === category);
  };
  const filteredQuestions = getFilteredQuestions(activeCategory);
  const currentQuestion = filteredQuestions[currentQuestionIndex];

  const handleSubmitTest = useCallback(() => {
    let correctAnswers = 0;
    let incorrectAnswers = 0;
    let unattemptedQuestions = 0;
    let finalScore = 0;
    const sectionalScores = categories.reduce((acc, cat) => ({ ...acc, [cat]: { correct: 0, incorrect: 0, unattempted: 0, score: 0 } }), {});

    questions.forEach(q => {
      const userAnswer = testAnswers[q.id];
      const category = q.category;
      
      if (testAnswers.hasOwnProperty(q.id)) {
        if (userAnswer === q.correctAnswer) {
          correctAnswers++;
          finalScore += 1;
          sectionalScores[category].correct++;
          sectionalScores[category].score += 1;
        } else {
          incorrectAnswers++;
          if (test.negativeMarking) {
            finalScore -= 0.25;
            sectionalScores[category].score -= 0.25;
          }
          sectionalScores[category].incorrect++;
        }
      } else {
        unattemptedQuestions++;
        sectionalScores[category].unattempted++;
      }
    });

    const finalResult = {
      totalQuestions: questions.length,
      correctAnswers,
      incorrectAnswers,
      unattemptedQuestions,
      finalScore: parseFloat(finalScore.toFixed(2)),
      userAnswers: testAnswers,
      testDetails: test,
      user: user.username,
      date: new Date().toISOString(),
      sectionalScores,
    };

    setTestResults(finalResult);
    addStudentResult(finalResult);
    setShowFeedbackModal(true);
  }, [questions, testAnswers, test, user, setTestResults, addStudentResult]);

  const handleFeedbackSubmit = useCallback((feedbackData) => {
    const newFeedback = {
      user: user.username,
      testTitle: test.title,
      ...feedbackData,
      date: new Date().toISOString(),
    };
    addTestFeedback(newFeedback);
    setShowFeedbackModal(false);
    navigate('/results');
  }, [user, test, addTestFeedback, navigate]);

  useEffect(() => {
    if (!test || showInstructionsModal) {
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prevTime => {
        if (prevTime <= 1) {
          clearInterval(timer);
          handleSubmitTest();
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [test, showInstructionsModal, handleSubmitTest]);

  const handleOptionChange = (e) => {
    const { value } = e.target;
    setTestAnswers({
      ...testAnswers,
      [currentQuestion.id]: parseInt(value),
    });
  };

  const handleClearResponse = () => {
    const newAnswers = { ...testAnswers };
    delete newAnswers[currentQuestion.id];
    setTestAnswers(newAnswers);
  };

  const handleMarkForReview = () => {
    setMarkedForReview(prevReview => ({
      ...prevReview,
      [currentQuestion.id]: !prevReview[currentQuestion.id],
    }));
  };

  const handleNextQuestion = () => {
    let nextIndex = currentQuestionIndex + 1;
    if (nextIndex >= filteredQuestions.length) {
      const currentCatIndex = categories.indexOf(activeCategory);
      const nextCatIndex = currentCatIndex + 1;
      if (nextCatIndex < categories.length) {
        setActiveCategory(categories[nextCatIndex]);
        setCurrentQuestionIndex(0);
      } else {
        handleSubmitTest();
      }
    } else {
      setCurrentQuestionIndex(nextIndex);
    }
  };

  const getQuestionCountByStatus = (status) => {
    return Object.values(questionStatus).filter(s => s.status === status).length;
  };

  const onStartTest = () => {
    setShowInstructionsModal(false);
  };

  if (!test) {
    navigate('/mock-tests');
    return null;
  }
  
  if (showInstructionsModal) {
    return <TestInstructionsModal show={true} onClose={() => navigate('/mock-tests')} onStart={onStartTest} isDarkMode={isDarkMode} testDetails={test} />;
  }

  // --- START OF FIX: Add checks for questions and currentQuestion
  if (questions.length === 0) {
    return (
      <div className={`p-8 text-center rounded-lg shadow-lg ${isDarkMode ? 'bg-gray-800 text-red-400' : 'bg-white text-red-600'}`}>
        <h2 className="text-2xl font-bold">No Questions Found</h2>
        <p className="mt-2">This test does not have any questions associated with it. Please contact support.</p>
        <button
          onClick={() => navigate('/mock-tests')}
          className={`mt-4 px-4 py-2 rounded-md font-semibold transition-colors duration-200 ${isDarkMode ? 'bg-blue-600 text-white' : 'bg-blue-500 text-white'}`}
        >
          Back to Mock Tests
        </button>
      </div>
    );
  }

  // If a category has no questions, the filteredQuestions array will be empty.
  // This check prevents an error if the user tries to navigate to a category with no questions.
  if (!currentQuestion) {
    return (
      <div className={`p-8 text-center rounded-lg shadow-lg ${isDarkMode ? 'bg-gray-800 text-red-400' : 'bg-white text-red-600'}`}>
        <h2 className="text-2xl font-bold">No Questions for this Category</h2>
        <p className="mt-2">The current category, "{activeCategory}", does not have any questions for this test. Please select another category.</p>
        <button
          onClick={() => setActiveCategory(questions[0]?.category || categories[0])}
          className={`mt-4 px-4 py-2 rounded-md font-semibold transition-colors duration-200 ${isDarkMode ? 'bg-blue-600 text-white' : 'bg-blue-500 text-white'}`}
        >
          Select Another Category
        </button>
      </div>
    );
  }
  // --- END OF FIX

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const currentQuestionId = currentQuestion.id;
  const isQuestionMarkedForReview = markedForReview.hasOwnProperty(currentQuestionId);

  return (
    <>
      <div className={`py-8 flex flex-col lg:flex-row gap-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
        <div className={`w-full lg:w-3/4 p-8 rounded-lg shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <div className="flex justify-between items-center mb-6">
            <h2 className={`text-4xl font-bold ${isDarkMode ? 'text-blue-400' : 'text-blue-700'}`}>
              {test.title}
            </h2>
            <div className={`text-2xl font-bold ${isDarkMode ? 'text-red-400' : 'text-red-600'}`}>
              Time Left: {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
            </div>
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
              {currentQuestion.options.map((option, index) => (
                <label key={index} className={`flex items-center cursor-pointer p-3 rounded-md transition duration-200
                  ${isDarkMode ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'}`}>
                  <input
                    type="radio"
                    name="currentQuestion"
                    value={index}
                    checked={testAnswers[currentQuestionId] === index}
                    onChange={handleOptionChange}
                    className={`form-radio h-6 w-6 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'} focus:ring-2 focus:ring-blue-300`}
                  />
                  <span className="ml-4 text-lg">{String.fromCharCode(65 + index)}. {option}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-4 justify-between mt-8">
            <button
              onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}
              disabled={currentQuestionIndex === 0}
              className={`px-7 py-3 rounded-lg shadow-md font-semibold text-lg transition duration-300 ease-in-out
                ${isDarkMode ? 'bg-gray-600 text-white hover:bg-gray-500' : 'bg-gray-500 text-white hover:bg-gray-600'}
                focus:outline-none focus:ring-4 focus:ring-gray-300 focus:ring-opacity-75 disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              Previous
            </button>
            <div className="flex flex-wrap gap-4 justify-center">
              <button
                onClick={handleClearResponse}
                className={`px-7 py-3 rounded-lg shadow-md font-semibold text-lg transition duration-300 ease-in-out
                  ${isDarkMode ? 'bg-orange-600 text-white hover:bg-orange-500' : 'bg-orange-500 text-white hover:bg-orange-600'}`}
              >
                Clear Response
              </button>
              <button
                onClick={handleMarkForReview}
                className={`px-7 py-3 rounded-lg shadow-md font-semibold text-lg transition duration-300 ease-in-out
                  ${isQuestionMarkedForReview ?
                    (isDarkMode ? 'bg-yellow-400 text-gray-900 hover:bg-yellow-300' : 'bg-yellow-400 text-gray-900 hover:bg-yellow-300') :
                    (isDarkMode ? 'bg-yellow-600 text-white hover:bg-yellow-500' : 'bg-yellow-500 text-white hover:bg-yellow-600')
                  } focus:outline-none focus:ring-4 focus:ring-yellow-300 focus:ring-opacity-75`}
              >
                {isQuestionMarkedForReview ? 'Unmark for Review' : 'Mark for Review'}
              </button>
            </div>
            {currentQuestionIndex < filteredQuestions.length - 1 ? (
              <button
                onClick={handleNextQuestion}
                className={`px-7 py-3 rounded-lg shadow-md font-semibold text-lg transition duration-300 ease-in-out
                  ${isDarkMode ? 'bg-blue-600 text-white hover:bg-blue-500' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
              >
                Save & Next
              </button>
            ) : (
              <button
                onClick={handleSubmitTest}
                className={`px-7 py-3 rounded-lg shadow-md font-semibold text-lg transition duration-300 ease-in-out
                  ${isDarkMode ? 'bg-green-600 text-white hover:bg-green-500' : 'bg-green-600 text-white hover:bg-green-700'}`}
              >
                Submit Test
              </button>
            )}
          </div>
        </div>
        <div className={`w-full lg:w-1/4 p-6 rounded-lg shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className={`text-2xl font-bold mb-4 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>
            Question Status
          </h3>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-3 text-center rounded-md border-2 border-green-500">
              <p className={`text-3xl font-extrabold ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>
                {getQuestionCountByStatus('Answered')}
              </p>
              <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Answered</p>
            </div>
            <div className="p-3 text-center rounded-md border-2 border-yellow-500">
              <p className={`text-3xl font-extrabold ${isDarkMode ? 'text-yellow-400' : 'text-yellow-600'}`}>
                {getQuestionCountByStatus('Marked for Review')}
              </p>
              <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Review</p>
            </div>
            <div className="p-3 text-center rounded-md border-2 border-gray-500">
              <p className={`text-3xl font-extrabold ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {getQuestionCountByStatus('Unattempted')}
              </p>
              <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Unattempted</p>
            </div>
            <div className="p-3 text-center rounded-md border-2 border-blue-500">
              <p className={`text-3xl font-extrabold ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                {getQuestionCountByStatus('Answered & Reviewed')}
              </p>
              <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Ans. & Review</p>
            </div>
          </div>
          <h3 className={`text-2xl font-bold mb-4 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>
            Question Palette
          </h3>
          <div className="grid grid-cols-5 gap-3">
            {questions.map((q, index) => {
              const status = questionStatus[q.id]?.status || 'Unattempted';
              let bgColor = 'bg-gray-400';
              if (status === 'Answered') bgColor = 'bg-green-500';
              if (status === 'Marked for Review') bgColor = 'bg-yellow-500';
              if (status === 'Answered & Reviewed') bgColor = 'bg-blue-500';

              return (
                <button
                  key={q.id}
                  onClick={() => {
                    setActiveCategory(q.category);
                    const newIndex = getFilteredQuestions(q.category).findIndex(fQ => fQ.id === q.id);
                    if (newIndex !== -1) setCurrentQuestionIndex(newIndex);
                  }}
                  className={`w-10 h-10 flex items-center justify-center rounded-md text-white font-bold transition duration-150 ${bgColor}`}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <FeedbackModal
        show={showFeedbackModal}
        isDarkMode={isDarkMode}
        onClose={() => {
          setShowFeedbackModal(false);
          navigate('/results');
        }}
        onSubmit={handleFeedbackSubmit}
      />
    </>
  );
}

export default TakeTestSection;
