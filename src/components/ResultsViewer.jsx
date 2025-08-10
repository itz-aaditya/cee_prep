import React from 'react';
import { useAdminData } from '../contexts/AdminDataContext';
import { CSVLink } from 'react-csv';

const ResultsViewer = ({ isDarkMode }) => {
  const { studentResults } = useAdminData();

  if (studentResults.length === 0) {
    return (
      <div className={`py-8 text-center ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>
        <h2 className="text-3xl font-bold mb-4">No student results recorded yet.</h2>
      </div>
    );
  }

  // Prepare data for CSV export
  const headers = [
    { label: "Test Title", key: "testDetails.title" },
    { label: "User", key: "user" },
    { label: "Date", key: "date" },
    { label: "Final Score", key: "finalScore" },
    { label: "Correct Answers", key: "correctAnswers" },
    { label: "Incorrect Answers", key: "incorrectAnswers" },
    { label: "Unattempted", key: "unattemptedQuestions" },
    ...Object.keys(studentResults[0].sectionalScores).flatMap(cat => [
      { label: `${cat} Score`, key: `sectionalScores.${cat}.score` },
      { label: `${cat} Correct`, key: `sectionalScores.${cat}.correct` },
      { label: `${cat} Incorrect`, key: `sectionalScores.${cat}.incorrect` }
    ])
  ];

  return (
    <div className="py-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className={`text-4xl font-bold ${isDarkMode ? 'text-blue-400' : 'text-blue-700'}`}>
          Student Results
        </h2>
        <CSVLink data={studentResults} headers={headers} filename={"student_results.csv"}
          className={`px-6 py-3 rounded-lg font-semibold text-lg transition duration-300 ease-in-out
            ${isDarkMode ? 'bg-green-600 text-white hover:bg-green-500' : 'bg-green-600 text-white hover:bg-green-700'}`}
        >
          Export to CSV
        </CSVLink>
      </div>

      <div className="space-y-6">
        {studentResults.map((result) => (
          <div
            key={result.id}
            className={`p-6 rounded-lg shadow-lg ${isDarkMode ? 'bg-gray-800 border-gray-700 text-gray-100' : 'bg-white border-blue-100 text-gray-900'}`}>
            <h3 className="text-2xl font-bold mb-2">{result.testDetails.title}</h3>
            <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              by <span className="font-bold">{result.user}</span> on {new Date(result.date).toLocaleString()}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 text-center">
              <div>
                <p className={`text-3xl font-extrabold ${result.finalScore >= 0 ? 'text-green-500' : 'text-red-500'}`}>{result.finalScore}</p>
                <p className="text-sm">Score</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-green-500">{result.correctAnswers}</p>
                <p className="text-sm">Correct</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-red-500">{result.incorrectAnswers}</p>
                <p className="text-sm">Incorrect</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-gray-400">{result.unattemptedQuestions}</p>
                <p className="text-sm">Unattempted</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResultsViewer;