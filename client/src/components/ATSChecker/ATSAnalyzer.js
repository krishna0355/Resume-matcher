// client/src/components/ATSChecker/ATSAnalyzer.js
const analyzeATSScore = (resumeData, jobDescription) => {
  const requiredKeywords = jobDescription
    .toLowerCase()
    .match(/\b\w+\b/g) || [];

  const resumeText = Object.values(resumeData)
    .join(' ')
    .toLowerCase();

  const foundKeywords = new Set();
  const missingKeywords = [];

  requiredKeywords.forEach(word => {
    if (resumeText.includes(word)) {
      foundKeywords.add(word);
    } else {
      missingKeywords.push(word);
    }
  });

  const matchRate = Math.floor((foundKeywords.size / requiredKeywords.length) * 100);

  const suggestions = [];

  if (!resumeData.education) suggestions.push("Add an Education section.");
  if (!resumeData.experience) suggestions.push("Add your work experience.");
  if ((resumeData.summary || '').length > 600)
    suggestions.push("Your summary is too long (aim for under 5-6 sentences).");

  return {
    score: matchRate,
    missingKeywords,
    suggestions,
    foundKeywords: Array.from(foundKeywords),
  };
};

export default analyzeATSScore;
