import React from 'react';
import { useNavigate } from 'react-router-dom';

const AuthLanding = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-gray-50 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 px-4 transition-colors duration-300">
      <div className="max-w-lg w-full text-center bg-white dark:bg-[#1e293b] shadow-lg rounded-lg p-10 border border-gray-200 dark:border-gray-700 transition-all">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">Welcome to ResumePro</h2>
        <p className="text-gray-500 dark:text-gray-300 mb-10">Get started by logging in or creating a new account</p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate('/login')}
            className="w-full md:w-1/2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition"
          >
            Login
          </button>
          <button
            onClick={() => navigate('/signup')}
            className="w-full md:w-1/2 bg-gray-100 hover:bg-gray-200 dark:bg-[#334155] dark:text-white dark:hover:bg-[#475569] text-gray-800 font-semibold py-2 rounded border border-gray-300 dark:border-gray-600 transition"
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthLanding;
