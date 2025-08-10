import React, { createContext, useState, useContext, useEffect } from 'react';

// Create a new context for results
const ResultsContext = createContext();

export const ResultsProvider = ({ children }) => {
  const [allResults, setAllResults] = useState([]);
  const [loading, setLoading] = useState(true);

  // In a real application, you would fetch this data from an API
  // For now, let's use some mock data to get things running.
  const mockResults = [
    { id: 1, userId: 1, testId: 1, testTitle: 'React Fundamentals', score: 8, totalQuestions: 10, date: new Date().toISOString() },
    { id: 2, userId: 2, testId: 1, testTitle: 'React Fundamentals', score: 9, totalQuestions: 10, date: new Date().toISOString() },
    { id: 3, userId: 1, testId: 2, testTitle: 'JavaScript Basics', score: 7, totalQuestions: 10, date: new Date().toISOString() },
  ];

  useEffect(() => {
    // Simulate fetching data from a server
    setTimeout(() => {
      setAllResults(mockResults);
      setLoading(false);
    }, 1000);
  }, []);

  // Function to get results for a specific user
  const getResultsForUser = (userId) => {
    return allResults.filter(result => result.userId === userId);
  };

  // Function to get all results (for admin view)
  const getResultsForAdmin = () => {
    return allResults;
  };

  return (
    <ResultsContext.Provider value={{ allResults, getResultsForUser, getResultsForAdmin, loading }}>
      {children}
    </ResultsContext.Provider>
  );
};

export const useResults = () => {
  return useContext(ResultsContext);
};
