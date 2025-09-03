// server/index.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import pdfParse from 'pdf-parse';
import mammoth from 'mammoth';
import OpenAI from 'openai';
import stopwords from './stopwords.js';
import weights from './weights.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const uploadDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

const upload = multer({ dest: 'uploads/' });

const openai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: 'https://openrouter.ai/api/v1',
  defaultHeaders: {
    'HTTP-Referer': 'http://localhost:3000',
    'X-Title': 'resume-job-matcher-app'
  }
});

app.post('/api/match', async (req, res) => {
  const { resume, preferences } = req.body;

  if (!resume || !preferences) {
    return res.status(400).json({ error: 'Missing resume or preferences' });
  }

  const prompt = `
Analyze this resume:\n${resume}
Based on the preferences: ${JSON.stringify(preferences)},
suggest the top 3 job roles with:
- Title
- Match Score (0-100)
- 1-line explanation
`;

  try {
    const response = await openai.chat.completions.create({
      model: 'mistralai/mistral-7b-instruct',
      messages: [{ role: 'user', content: prompt }],
    });

    const result = response.choices[0].message.content;
    res.json({ result });
  } catch (error) {
    console.error('❌ OpenRouter Error:', error);
    res.status(500).json({ error: error.message || 'Something went wrong' });
  }
});

app.post('/upload', upload.single('resume'), async (req, res) => {
  const file = req.file;
  try {
    let text = '';

    if (file.mimetype === 'application/pdf') {
      const buffer = fs.readFileSync(file.path);
      const data = await pdfParse(buffer);
      text = data.text;
    } else if (
      file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ) {
      const buffer = fs.readFileSync(file.path);
      const result = await mammoth.extractRawText({ buffer });
      text = result.value;
    } else {
      return res.status(400).json({ error: 'Unsupported file type.' });
    }

    fs.unlinkSync(file.path);
    return res.json({ extractedText: text });
  } catch (err) {
    console.error('Text extraction failed:', err);
    return res.status(500).json({ error: 'Text extraction failed' });
  }
});

app.post('/analyze', async (req, res) => {
  const { resumeText, jobDesc } = req.body;

  if (!resumeText || !jobDesc) {
    return res.status(400).json({ error: 'Missing resume or job description' });
  }

  const normalize = (text) =>
    text
      .toLowerCase()
      .replace(/[^\w\s]/g, '')
      .split(/\s+/)
      .filter(word => word && !stopwords.includes(word));

  const resumeWords = new Set(normalize(resumeText));
  const jdWords = normalize(jobDesc);

  const matchedWords = jdWords.filter(word => resumeWords.has(word));
  const uniqueMatches = [...new Set(matchedWords)];

  let totalScore = 0;
  let maxScore = 0;

  jdWords.forEach(word => {
    const weight = weights[word] || 1;
    maxScore += weight;
    if (resumeWords.has(word)) {
      totalScore += weight;
    }
  });

  let fuzzyMatched = [];
  for (let jdWord of jdWords) {
    for (let resumeWord of resumeWords) {
      if (resumeWord.includes(jdWord) || jdWord.includes(resumeWord)) {
        fuzzyMatched.push(jdWord);
        break;
      }
    }
  }

  const combinedMatches = [...new Set([...uniqueMatches, ...fuzzyMatched])];
  const weightedFuzzyScore = Math.min(100, Math.floor((combinedMatches.length / jdWords.length) * 100));

  return res.json({ score: weightedFuzzyScore, matchedWords: combinedMatches });
});

app.post('/semantic-analyze', async (req, res) => {
  const { resumeText, jobDesc } = req.body;

  if (!resumeText || !jobDesc) {
    return res.status(400).json({ error: 'Missing resume or job description' });
  }

  const prompt = `
Evaluate how well this resume matches the job description.

Resume:
${resumeText}

Job Description:
${jobDesc}

Respond in JSON format like this:
{
  "semanticScore": 0-100,
  "summaryExplanation": "1-2 sentence analysis of how well the resume matches and why."
}
`;

  try {
    const response = await openai.chat.completions.create({
      model: 'mistralai/mistral-7b-instruct',
      messages: [{ role: 'user', content: prompt }],
    });

    const raw = response.choices[0].message.content;
    const json = JSON.parse(raw);
    res.json(json);
  } catch (err) {
    console.error('❌ Semantic ATS error:', err.message);
    res.status(500).json({ error: 'Semantic analysis failed', detail: err.message });
  }
});

app.post('/suggest-roles', async (req, res) => {
  const { resumeText } = req.body;
  if (!resumeText) {
    return res.status(400).json({ error: 'Missing resume text' });
  }

  const prompt = `
You are an AI trained to extract information.

Resume:
${resumeText}

Extract and return ONLY a pure JSON array of the 3 most relevant job roles for this resume.
Do not include any explanation or extra characters. Only reply like:
["Frontend Developer", "React Developer", "UI Engineer"]
`;

    try {
    const response = await openai.chat.completions.create({
      model: 'mistralai/mistral-7b-instruct',
      messages: [{ role: 'user', content: prompt }],
    });

    const content = response.choices[0].message.content;

    try {
      const roles = JSON.parse(content.trim());
      res.json({ roles });
    } catch (parseError) {
      console.error('❌ Suggest roles parse error:', parseError.message);
      res.status(500).json({ error: 'Failed to parse roles', raw: content });
    }
  } catch (err) {
    console.error('❌ Suggest roles API error:', err.message);
    res.status(500).json({ error: 'Failed to call GPT API', detail: err.message });
  }
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
