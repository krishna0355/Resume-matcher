// client/src/components/ATSChecker/ATSResult.js
import React from 'react';

const ATSResult = ({ result }) => {
  if (!result) return null;

  return (
    <div className="bg-white shadow p-4 mt-6 rounded">
      <h3 className="text-xl font-bold mb-2">ATS Compatibility Score</h3>
      <p className="text-2xl font-semibold text-green-600">{result.score}% Match</p>

      {result.suggestions.length > 0 && (
        <div className="mt-4">
          <h4 className="font-semibold text-red-500">Suggestions:</h4>
          <ul className="list-disc list-inside text-sm">
            {result.suggestions.map((s, idx) => (
              <li key={idx}>{s}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-4">
        <h4 className="font-semibold">Missing Keywords:</h4>
        <p className="text-sm text-yellow-700">
          {result.missingKeywords.join(', ') || 'None 🎉'}
        </p>
      </div>
    </div>
  );
};

export default ATSResult;
