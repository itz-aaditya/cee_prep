import React from 'react';

function Footer({ isDarkMode }) {
  return (
    <footer className={`pt-8 mt-8 border-t text-center text-base transition-colors duration-500
      ${isDarkMode ? 'border-gray-700' : 'border-gray-200'} text-gray-500`}>
      <p>&copy; {new Date().getFullYear()} CEE Prep Nepal. All rights reserved.</p>
      <p className="mt-2">Designed for aspiring medical students.</p>
    </footer>
  );
}

export default Footer;