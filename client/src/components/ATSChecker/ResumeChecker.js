import React, { useState } from 'react';
import axios from 'axios';

const ResumeChecker = () => {
  const [file, setFile] = useState(null);
  const [jobDesc, setJobDesc] = useState('');
  const [score, setScore] = useState(null);
  const [semanticScore, setSemanticScore] = useState(null);
  const [semanticExplanation, setSemanticExplanation] = useState('');
  const [missingKeywords, setMissingKeywords] = useState([]);
  const [suggestedRoles, setSuggestedRoles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleCheckScore = async () => {
    if (!file) {
      setError('Please upload a resume.');
      return;
    }

    setLoading(true);
    setError(null);
    setScore(null);
    setSemanticScore(null);
    setSemanticExplanation('');
    setMissingKeywords([]);
    setSuggestedRoles([]);

    try {
      const formData = new FormData();
      formData.append('resume', file);

      const uploadRes = await axios.post('http://localhost:5000/upload', formData);
      const resumeText = uploadRes.data.extractedText;

      if (jobDesc.trim()) {
        const analysisRes = await axios.post('http://localhost:5000/analyze', {
          resumeText,
          jobDesc,
        });

        setScore(analysisRes.data.score);
        const { matchedWords } = analysisRes.data;

        const jdWords = jobDesc
          .toLowerCase()
          .replace(/[^\w\s]/g, '')
          .split(/\s+/)
          .filter(word => word);

        const missing = jdWords.filter(word => !matchedWords.includes(word));
        const uniqueMissing = [...new Set(missing)];
        setMissingKeywords(uniqueMissing);

        const semanticRes = await axios.post('http://localhost:5000/semantic-analyze', {
          resumeText,
          jobDesc,
        });

        setSemanticScore(semanticRes.data.semanticScore);
        setSemanticExplanation(semanticRes.data.summaryExplanation);
      } else {
        const suggestRes = await axios.post('http://localhost:5000/suggest-roles', {
          resumeText,
        });
        if (suggestRes.data.roles) {
          setSuggestedRoles(suggestRes.data.roles);
        }

        const selfAnalysis = await axios.post('http://localhost:5000/analyze', {
          resumeText,
          jobDesc: resumeText,
        });
        setScore(selfAnalysis.data.score);
      }
    } catch (err) {
      console.error('Error checking score:', err);
      setError('Failed to analyze resume.');
    }

    setLoading(false);
  };

  const renderProgressBar = (value) => {
    let bgColor = 'bg-red-500';
    if (value >= 70) bgColor = 'bg-green-500';
    else if (value >= 40) bgColor = 'bg-yellow-500';

    return (
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 mt-2">
        <div
          className={`${bgColor} h-4 rounded-full transition-all duration-500`}
          style={{ width: `${value}%` }}
        ></div>
      </div>
    );
  };

  return (
    <div className="max-w-xl mx-auto mt-12 bg-white dark:bg-gray-900 shadow-md rounded-md p-6 text-center text-gray-800 dark:text-gray-100">
      <h2 className="text-2xl font-bold mb-4">ATS Score Checker</h2>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Upload Resume (PDF/DOCX)</label>
        <input
          type="file"
          accept=".pdf,.docx"
          onChange={handleFileChange}
          className="w-full text-sm border border-gray-300 dark:border-gray-600 p-2 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
        />
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Paste Job Description (optional)</label>
        <textarea
          rows={5}
          value={jobDesc}
          onChange={(e) => setJobDesc(e.target.value)}
          className="w-full border border-gray-300 dark:border-gray-600 p-2 rounded text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
          placeholder="Paste the job description you're applying to (optional)"
        ></textarea>
      </div>

      <button
        onClick={handleCheckScore}
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-md font-medium"
        disabled={loading}
      >
        {loading ? 'Analyzing...' : 'Check My ATS Score'}
      </button>

      {semanticScore !== null && (
        <div className="mt-6">
          <div className="text-md font-semibold">Semantic Match Score: {semanticScore}/100</div>
          {renderProgressBar(semanticScore)}
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{semanticExplanation}</p>
        </div>
      )}

      {score !== null && (
        <div className="mt-6">
          <div className="text-md font-semibold">ATS Score: {score}/100</div>
          {renderProgressBar(score)}
        </div>
      )}

      {missingKeywords.length > 0 && (
        <div className="mt-6 text-left">
          <h4 className="font-semibold text-sm text-red-700 dark:text-red-400">Missing Keywords:</h4>
          <p className="text-sm text-gray-700 dark:text-gray-200">{missingKeywords.join(', ')}</p>
        </div>
      )}

      {suggestedRoles.length > 0 && (
        <div className="mt-6 text-left">
          <h4 className="font-semibold text-sm text-blue-700 dark:text-blue-400">Suggested Job Roles Based on Resume:</h4>
          <ul className="text-sm text-gray-800 dark:text-gray-200 list-disc list-inside">
            {suggestedRoles.map((role, i) => (
              <li key={i}>{role}</li>
            ))}
          </ul>
        </div>
      )}

      {error && <p className="mt-4 text-red-500 dark:text-red-400 text-sm">{error}</p>}
    </div>
  );
};

export default ResumeChecker;
