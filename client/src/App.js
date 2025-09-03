import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import ResumeBuilder from './components/ResumeBuilder';
import ResumeUpload from './components/ResumeUpload';
import AuthLanding from './components/AuthLanding';
import Login from './components/Login';
import Signup from './components/Signup';
import Navbar from './components/Navbar';
import TemplateSelector from './components/ResumeBuilder/TemplateSelector';
import ResumeChecker from './components/ATSChecker/ResumeChecker';
import { supabase } from './supabaseClient';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      listener?.subscription?.unsubscribe?.();
    };
  }, []);

  return (
    <div className="bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 min-h-screen">
      <Router>
        <Navbar user={user} />
        <Routes>
          <Route path="/" element={<LandingPage user={user} />} />
          <Route path="/resume-builder" element={<ResumeBuilder />} />
          <Route path="/resume-upload" element={<ResumeUpload />} />
          <Route path="/templates" element={<TemplateSelector />} />
          <Route path="/auth" element={<AuthLanding />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/resume-checker" element={<ResumeChecker />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
