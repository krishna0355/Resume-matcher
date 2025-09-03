import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import DarkModeToggle from './DarkModeToggle';

const Navbar = ({ user }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-gray-800 dark:text-white">
          <span className="text-blue-600">Resume</span>Matcher
        </Link>

        {/* Hamburger Button for Mobile */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-gray-600 md:hidden focus:outline-none dark:text-gray-200"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-6 text-gray-700 dark:text-gray-200 font-medium items-center">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <Link to="/resume-checker" className="hover:text-blue-600">ATS Score Checker</Link>
          <Link to="/resume-builder" className="hover:text-blue-600">Resume Builder</Link>

          {user ? (
            <>
              <span className="text-sm text-gray-600 dark:text-gray-300">{user.email}</span>
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600 text-sm"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => navigate('/auth')}
                className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700 text-sm"
              >
                Login / Signup
              </button>
            </>
          )}

          {/* Dark Mode Toggle on the far right */}
          <DarkModeToggle />
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-4">
          <Link to="/" className="block py-2 text-gray-700 dark:text-gray-200 hover:text-blue-600" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/resume-builder" className="block py-2 text-gray-700 dark:text-gray-200 hover:text-blue-600" onClick={() => setMenuOpen(false)}>Resume Builder</Link>
          <Link to="/resume-checker" className="block py-2 text-gray-700 dark:text-gray-200 hover:text-blue-600" onClick={() => setMenuOpen(false)}>Resume Checker</Link>

          {user ? (
            <>
              <p className="text-sm text-gray-600 dark:text-gray-300 pt-2">{user.email}</p>
              <button
                onClick={() => {
                  handleLogout();
                  setMenuOpen(false);
                }}
                className="mt-2 bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600 text-sm w-full"
              >
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={() => {
                navigate('/auth');
                setMenuOpen(false);
              }}
              className="mt-2 bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700 text-sm w-full"
            >
              Login / Signup
            </button>
          )}

          {/* Dark mode toggle in mobile menu */}
          <div className="mt-3">
            <DarkModeToggle />
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
