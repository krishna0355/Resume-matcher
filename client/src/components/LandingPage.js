import React from 'react';
import { useNavigate } from 'react-router-dom';
import heroImg from '../assets/img/hero/hero-2/hero-img.svg';
import { motion } from 'framer-motion';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-gradient-to-br from-white to-blue-50 dark:from-gray-900 dark:to-gray-800 min-h-screen flex flex-col justify-between text-gray-800 dark:text-gray-100">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-12"
      >
        <div className="md:w-1/2 text-center md:text-left mb-12 md:mb-0 transition-transform duration-300 hover:scale-[1.03]">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4 text-gray-900 dark:text-white">
            Create Resumes That <span className="text-indigo-600">Get You Hired</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg md:text-base mb-6 max-w-md">
            Build an ATS-friendly resume or optimize your existing one using AI and curated templates.
          </p>
          <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
            <button onClick={() => navigate('/resume-builder')} className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-md text-sm font-medium shadow-md">Create New Resume</button>
            <button onClick={() => navigate('/resume-checker')} className="border border-indigo-600 text-indigo-600 hover:bg-indigo-50 dark:hover:bg-gray-800 px-6 py-3 rounded-md text-sm font-medium shadow-sm">ATS Score Checker</button>
            <button onClick={() => navigate('/resume-upload')} className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-md text-sm font-medium shadow-md">Resume Matcher</button>
            <button onClick={() => navigate('/templates')} className="border border-indigo-600 text-indigo-600 hover:bg-indigo-50 dark:hover:bg-gray-800 px-6 py-3 rounded-md text-sm font-medium shadow-sm">Choose a Template</button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="md:w-1/2 flex justify-center"
        >
          <img src={heroImg} alt="Resume illustration" className="w-full max-w-md drop-shadow-md hover:scale-[1.02] transition-all duration-300" />
        </motion.div>
      </motion.div>

      {/* Why Choose Section */}
      <div className="bg-white dark:bg-gray-900 py-12 px-6 md:px-20 text-center">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Why Choose ResumeMatcher?</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
          Whether you're a fresher or a working professional, our AI-powered platform helps you build standout resumes
          that pass ATS filters and impress recruiters instantly.
        </p>
        <div className="grid sm:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <div className="p-6 bg-blue-50 dark:bg-gray-800 rounded shadow-sm">
            <h3 className="font-semibold text-indigo-600 mb-1">🚀 AI Suggestions</h3>
            <p className="text-sm text-gray-700 dark:text-gray-300">Get GPT-powered resume tips and improvement feedback.</p>
          </div>
          <div className="p-6 bg-blue-50 dark:bg-gray-800 rounded shadow-sm">
            <h3 className="font-semibold text-indigo-600 mb-1">📝 Template Variety</h3>
            <p className="text-sm text-gray-700 dark:text-gray-300">Pick from beautiful, clean, and recruiter-approved designs.</p>
          </div>
          <div className="p-6 bg-blue-50 dark:bg-gray-800 rounded shadow-sm">
            <h3 className="font-semibold text-indigo-600 mb-1">📊 ATS Score Tracking</h3>
            <p className="text-sm text-gray-700 dark:text-gray-300">Check and improve your resume’s score in real-time.</p>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="bg-indigo-50 dark:bg-gray-800 py-12 px-6 md:px-20 text-center">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">📬 Stay in the Loop</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-xl mx-auto">
          Subscribe to our newsletter to receive expert resume tips, product updates, and exclusive offers.
        </p>
        <form className="flex flex-col sm:flex-row justify-center gap-3 max-w-xl mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-2 rounded border border-gray-300 dark:border-gray-600 w-full sm:w-auto flex-1 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100"
          />
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-md font-medium"
          >
            Subscribe
          </button>
        </form>
      </div>

      {/* Testimonials Section */}
<div className="bg-white dark:bg-[#0f172a] py-16 px-6 md:px-20 transition-colors duration-300">
  <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800 dark:text-white mb-10">What Our Users Say</h2>
  <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
    {[
      {
        name: 'Anjali T.',
        feedback: 'ResumeMatcher helped me land my first internship. The ATS score was so helpful!',
      },
      {
        name: 'Rahul P.',
        feedback: 'The AI suggestions improved my resume instantly. Recruiters replied within days.',
      },
      {
        name: 'Maya R.',
        feedback: 'Templates are clean and professional. I finally feel confident applying.',
      },
    ].map((testimonial, i) => (
      <div key={i} className="bg-indigo-50 dark:bg-[#1e293b] p-6 rounded-md shadow transition-all">
        <p className="text-gray-700 dark:text-gray-200 mb-3">“{testimonial.feedback}”</p>
        <div className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">— {testimonial.name}</div>
      </div>
    ))}
  </div>
</div>

{/* Resume Preview Section */}
<div className="bg-gray-50 dark:bg-[#0f172a] py-16 px-6 md:px-20 transition-colors duration-300">
  <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800 dark:text-white mb-10">Preview Our Resume Templates</h2>
  <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
    {[1, 2, 3].map((i) => (
      <div
        key={i}
        className="bg-white dark:bg-[#1e293b] rounded overflow-hidden shadow hover:scale-[1.02] transition-transform"
      >
        <img
          src={require(`../assets/img/templates/template-${i}.png`)}
          alt={`Resume Template ${i}`}
          className="w-full h-64 object-cover"
        />
        <div className="p-4 text-center">
          <h4 className="text-sm font-semibold text-gray-800 dark:text-white">Template {i}</h4>
        </div>
      </div>
    ))}
  </div>
</div>


      {/* Footer */}
      <footer className="bg-gray-900 text-white py-10 mt-10">
        <div className="max-w-6xl mx-auto px-6 md:px-12 grid sm:grid-cols-3 gap-6 text-sm">
          <div>
            <h4 className="font-semibold text-lg mb-2">ResumeMatcher</h4>
            <p className="text-gray-400">Build smart resumes powered by AI to boost your career in 2025 and beyond.</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Quick Links</h4>
            <ul className="space-y-1">
              <li><a href="/resume-builder" className="hover:text-indigo-400">Create Resume</a></li>
              <li><a href="/resume-checker" className="hover:text-indigo-400">ATS Checker</a></li>
              <li><a href="/templates" className="hover:text-indigo-400">Templates</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Legal</h4>
            <ul className="space-y-1">
              <li><a href="#" className="hover:text-indigo-400">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-indigo-400">Terms of Service</a></li>
              <li><a href="#" className="hover:text-indigo-400">Contact Us</a></li>
            </ul>
          </div>
        </div>
        <div className="text-center text-gray-500 text-xs mt-8">© 2025 ResumeMatcher. All rights reserved.</div>
      </footer>
    </div>
  );
};

export default LandingPage;
