import React from 'react';
import { Link } from 'react-router-dom';

function HomeSection({ isDarkMode }) {
  return (
    <div className="py-8">
      <div className="text-center mb-12">
        <h2 className={`text-5xl font-extrabold leading-tight mb-4 ${isDarkMode ? 'text-gray-100' : 'text-gray-800'}`}>
          Welcome to Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-green-500">CEE Preparation Hub!</span>
        </h2>
        <p className={`text-xl md:text-2xl leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          Your ultimate platform for CEE mock tests and comprehensive study materials.
        </p>
        <div className="mt-10 flex justify-center space-x-4">
          <Link
            to="/mock-tests"
            className={`px-10 py-5 rounded-xl shadow-xl font-bold text-xl transition duration-300 ease-in-out transform hover:scale-105
              ${isDarkMode ? 'bg-green-700 text-white hover:bg-green-600' : 'bg-green-600 text-white hover:bg-green-700'}
              focus:outline-none focus:ring-4 focus:ring-green-300 focus:ring-opacity-75`}
          >
            Start Your Mock Test Journey
          </Link>
        </div>
      </div>

      <div className={`p-8 rounded-lg shadow-md mb-12 ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-blue-100'}`}>
        <h3 className={`text-4xl font-bold mb-6 text-center ${isDarkMode ? 'text-blue-400' : 'text-blue-700'}`}>
          About the CEE Examination
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="text-lg leading-relaxed">
            <p className={`mb-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              The <strong>Common Entrance Examination (CEE)</strong> is a crucial gateway for aspiring medical students in Nepal. It's a highly competitive exam that determines admission to various undergraduate medical programs across the country.
            </p>
            <p className={`mb-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Success in the CEE requires a strong foundation in <strong>Physics, Chemistry, and Biology</strong>, along with excellent problem-solving skills and time management. Our platform is designed to help you master these areas through realistic mock tests and targeted practice.
            </p>
            <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Prepare effectively, identify your strengths and weaknesses, and boost your confidence for the actual examination.
            </p>
          </div>
          <div className="flex justify-center items-center">
            <img
              src="https://images.unsplash.com/photo-1532630571098-799abf7144e8?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Medical Study"
              className="rounded-lg shadow-lg w-full h-auto max-w-sm"
              onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/400x250/AEC6CF/2C3E50?text=Medical+Study+Fallback'; }}
            />
          </div>
        </div>
      </div>

      <div className={`p-8 rounded-lg shadow-md ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-purple-100'}`}>
        <h3 className={`text-4xl font-bold mb-6 text-center ${isDarkMode ? 'text-purple-400' : 'text-purple-700'}`}>
          Why Choose CEE Prep Nepal?
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Realistic Mock Tests', imageUrl: 'https://cdn-icons-png.flaticon.com/512/3135/3135728.png', description: 'Practice with tests designed to mimic the actual CEE exam pattern and difficulty.' },
            { title: 'Detailed Performance Analytics', imageUrl: 'https://cdn-icons-png.flaticon.com/512/1032/1032433.png', description: 'Get insights into your performance to identify areas for improvement.' },
            { title: 'Dedicated Support', imageUrl: 'https://cdn-icons-png.flaticon.com/512/2950/2950523.png', description: 'We are here to support your journey towards medical excellence.' },
          ].map((item, i) => (
            <div key={i} className="text-center p-4 rounded-md">
              <img
                src={item.imageUrl}
                alt={`${item.title} Icon`}
                className="mx-auto mb-4 rounded-full shadow-md w-24 h-24 object-contain"
                onError={(e) => { e.target.onerror = null; e.target.src=`https://placehold.co/100x100/4A235A/${item.iconColor}?text=Icon+Fallback`; }}
              />
              <h4 className={`text-2xl font-semibold mb-2 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>{item.title}</h4>
              <p className={`${isDarkMode ? 'text-lg text-gray-300' : 'text-lg text-gray-600'}`}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HomeSection;