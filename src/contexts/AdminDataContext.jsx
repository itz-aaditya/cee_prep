// src/contexts/AdminDataContext.jsx

import React, { createContext, useState, useContext } from 'react';
import { mockTests as initialMockTests, mockTestQuestions as initialMockTestQuestions } from '../data/mockData';
import { mockUsers as initialMockUsers } from '../data/mockUsers';

const AdminDataContext = createContext();

export const AdminDataProvider = ({ children }) => {
  const [mockTests, setMockTests] = useState(initialMockTests);
  const [mockTestQuestions, setMockTestQuestions] = useState(initialMockTestQuestions);
  const [studentResults, setStudentResults] = useState([]);
  const [testFeedback, setTestFeedback] = useState([]);
  const [registeredUsers, setRegisteredUsers] = useState(initialMockUsers);

  // Function to add a user to the registeredUsers list
  const addRegisteredUser = (newUser) => {
    setRegisteredUsers(prevUsers => [...prevUsers, newUser]);
  };

  const addTest = (newTest) => {
    setMockTests(prevTests => [...prevTests, { ...newTest, id: prevTests.length > 0 ? Math.max(...prevTests.map(t => t.id)) + 1 : 1 }]);
  };

  const updateTest = (updatedTest) => {
    setMockTests(prevTests => prevTests.map(test =>
      test.id === updatedTest.id ? updatedTest : test
    ));
  };

  const deleteTest = (testId) => {
    setMockTests(prevTests => prevTests.filter(test => test.id !== testId));
    setMockTestQuestions(prevQuestions => prevQuestions.filter(q => q.testId !== testId));
  };

  const addQuestion = (newQuestion) => {
    setMockTestQuestions(prevQuestions => [...prevQuestions, { ...newQuestion, id: prevQuestions.length > 0 ? Math.max(...prevQuestions.map(q => q.id)) + 1 : 1 }]);
  };

  const updateQuestion = (updatedQuestion) => {
    setMockTestQuestions(prevQuestions => prevQuestions.map(question =>
      question.id === updatedQuestion.id ? updatedQuestion : question
    ));
  };

  const deleteQuestion = (questionId) => {
    setMockTestQuestions(prevQuestions => prevQuestions.filter(question => question.id !== questionId));
  };

  const addStudentResult = (newResult) => {
    setStudentResults(prevResults => [...prevResults, { ...newResult, id: Date.now() }]);
  };

  const addTestFeedback = (newFeedback) => {
    setTestFeedback(prevFeedback => [...prevFeedback, { ...newFeedback, id: Date.now() }]);
  };

  return (
    <AdminDataContext.Provider value={{
      mockTests,
      mockTestQuestions,
      addTest,
      updateTest,
      deleteTest,
      addQuestion,
      updateQuestion,
      deleteQuestion,
      studentResults,
      addStudentResult,
      testFeedback,
      addTestFeedback,
      registeredUsers,
      addRegisteredUser, // Make sure this is exposed
    }}>
      {children}
    </AdminDataContext.Provider>
  );
};

export const useAdminData = () => {
  return useContext(AdminDataContext);
};