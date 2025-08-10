import React from 'react';
import { useAdminData } from '../contexts/AdminDataContext';
import { CSVLink } from 'react-csv';
import { FaUserGraduate } from 'react-icons/fa';

const StudentManager = ({ isDarkMode }) => {
  const { registeredUsers } = useAdminData();

  const headers = [
    { label: "ID", key: "id" },
    { label: "Username", key: "username" },
    { label: "Email", key: "email" },
    { label: "Role", key: "role" },
    { label: "Registration Date", key: "registrationDate" },
  ];

  return (
    <div className="py-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className={`text-4xl font-bold ${isDarkMode ? 'text-blue-400' : 'text-blue-700'}`}>
          Registered Students
        </h2>
        <CSVLink data={registeredUsers} headers={headers} filename={"registered_students.csv"}
          className={`px-6 py-3 rounded-lg font-semibold text-lg transition duration-300 ease-in-out
            ${isDarkMode ? 'bg-green-600 text-white hover:bg-green-500' : 'bg-green-600 text-white hover:bg-green-700'}`}
        >
          Export to CSV
        </CSVLink>
      </div>
      
      <div className="overflow-x-auto">
        <table className={`min-w-full rounded-lg shadow-md ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <thead className={`${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
            <tr>
              <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                ID
              </th>
              <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                Username
              </th>
              <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                Email
              </th>
              <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                Role
              </th>
              <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                Registration Date
              </th>
            </tr>
          </thead>
          <tbody className={`${isDarkMode ? 'divide-y divide-gray-700' : 'divide-y divide-gray-200'}`}>
            {registeredUsers.map(user => (
              <tr key={user.id} className={`${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'}`}>
                <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}>{user.id}</td>
                <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}>{user.username}</td>
                <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}>{user.email}</td>
                <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}>{user.role}</td>
                <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}>{user.registrationDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentManager;