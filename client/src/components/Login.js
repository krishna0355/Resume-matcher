import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';
import loginImage from '../assets/img/signup/login-1/login-img.svg';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError(error.message);
    } else {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center bg-white dark:bg-[#0f172a] text-gray-900 dark:text-white transition-colors duration-300">
      {/* 🖼️ Image Side */}
      <div className="md:w-1/2 hidden md:flex items-center justify-center p-8">
        <img src={loginImage} alt="Login illustration" className="max-w-md w-full" />
      </div>

      {/* 🧾 Form Side */}
      <div className="md:w-1/2 w-full flex items-center justify-center px-6 py-12">
        <div className="bg-gray-100 dark:bg-[#1e293b] p-8 rounded-xl shadow-md w-full max-w-md transition-colors duration-300">
          <h2 className="text-3xl font-bold mb-6 text-center">Login to Your Account</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 rounded bg-white dark:bg-[#334155] border border-gray-300 dark:border-[#475569] text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 rounded bg-white dark:bg-[#334155] border border-gray-300 dark:border-[#475569] text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded"
            >
              Log In
            </button>
          </form>
          <p className="mt-4 text-center text-gray-500 dark:text-gray-400 text-sm">
            Don’t have an account?{' '}
            <span
              className="text-blue-500 hover:text-blue-400 cursor-pointer underline"
              onClick={() => navigate('/signup')}
            >
              Sign Up
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
