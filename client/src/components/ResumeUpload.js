import { useState } from 'react';
import axios from 'axios';
import { supabase } from '../supabaseClient';

function ResumeUpload() {
  const [resume, setResume] = useState('');
  const [result, setResult] = useState('');

  const handleSubmit = async () => {
    const response = await axios.post('http://localhost:5000/api/match', {
      resume,
      preferences: { domain: "Web Development", location: "Remote" }
    });

    const matches = response.data.result;
    setResult(matches);

    await supabase.from('job_matches').insert([{ resume, matches }]);
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">AI Resume Matcher</h2>
      <textarea
        rows="10"
        className="w-full p-2 border border-gray-300"
        placeholder="Paste your resume text here..."
        value={resume}
        onChange={(e) => setResume(e.target.value)}
      />
      <button
        onClick={handleSubmit}
        className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
      >
        Match Jobs
      </button>
      {result && (
        <div className="mt-6 bg-gray-100 p-4 rounded">
          <h3 className="font-semibold mb-2">Matches:</h3>
          <pre>{result}</pre>
        </div>
      )}
    </div>
  );
}

export default ResumeUpload;
