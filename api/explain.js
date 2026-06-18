// POST /api/explain
// Body (per-question): {
//   mode: "question",
//   topic, subject, language, questionText, options, correctAnswer, studentAnswer
// }
// Body (per-topic): { mode: "topic", topic, subject, language }
// Response: { explanation: "..." }
//
// Same principle as generate-questions.js: the Gemini key stays server-side.

const GEMINI_MODEL = "gemini-2.5-flash";
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 20;

function isRateLimited(key) {
  const now = Date.now();
  const entry = rateLimitMap.get(key) || { count: 0, windowStart: now };
  if (now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
    entry.count = 0;
    entry.windowStart = now;
  }
  entry.count += 1;
  rateLimitMap.set(key, entry);
  return entry.count > RATE_LIMIT_MAX_REQUESTS;
}

function styleInstruction(language) {
  return language === "hinglish"
    ? "Respond in simple, friendly Hinglish (mix of Hindi and English, like a senior student explaining to a junior)."
    : "Respond in simple, friendly English, like a senior student explaining to a junior.";
}

function buildTopicPrompt({ topic, subject, language }) {
  return `You are NeuroPlan, an AI tutor for Indian JEE aspirants. A student is weak in the topic '${topic}' (${subject}). ${styleInstruction(
    language
  )} Cover: (1) the core idea in 2-3 sentences, (2) one common mistake students make, (3) one quick tip to remember it. Keep it under 120 words total. Be warm and encouraging, not robotic.`;
}

function buildQuestionPrompt({ topic, subject, language, questionText, options, correctAnswer, studentAnswer }) {
  const optionsText = Object.entries(options || {})
    .map(([key, val]) => `${key}) ${val}`)
    .join("\n");
  const studentAnswerText = studentAnswer
    ? `${studentAnswer}) ${options?.[studentAnswer] ?? ""}`
    : "Not attempted (skipped)";

  return `You are NeuroPlan, an AI tutor for Indian JEE aspirants. Here is a JEE-level question from the topic '${topic}' (${subject}):

Question: ${questionText}
Options:
${optionsText}

Correct answer: ${correctAnswer}) ${options?.[correctAnswer] ?? ""}
Student's answer: ${studentAnswerText}

${styleInstruction(
  language
)} Cover, in this order: (1) the core concept this question is testing, in 1-2 sentences, (2) the strategy/approach to solve this type of question quickly, (3) a brief step-by-step solution leading to the correct answer, (4) if the student's answer was wrong or skipped, point out the likely mistake or why they may have skipped it. Keep the total response under 180 words. Use simple language and be encouraging, not robotic.`;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const clientKey = req.headers["x-forwarded-for"] || "unknown";
  if (isRateLimited(clientKey)) {
    return res.status(429).json({ error: "Rate limit exceeded. Try again in a minute." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "Server is not configured with a Gemini API key." });
  }

  const body = req.body || {};
  const { mode, topic, subject, language } = body;

  if (!topic || !subject || !mode) {
    return res.status(400).json({ error: "mode, topic, and subject are required" });
  }

  const prompt =
    mode === "question" ? buildQuestionPrompt(body) : buildTopicPrompt({ topic, subject, language });

  try {
    const geminiResponse = await fetch(`${GEMINI_URL}?key=${apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { maxOutputTokens: 500 },
      }),
    });

    if (!geminiResponse.ok) {
      const errText = await geminiResponse.text();
      console.error("Gemini API error:", geminiResponse.status, errText);
      return res.status(502).json({ error: "Upstream AI provider error" });
    }

    const data = await geminiResponse.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text || !text.trim()) {
      return res.status(502).json({ error: "Empty response from AI provider" });
    }

    return res.status(200).json({ explanation: text.trim() });
  } catch (err) {
    console.error("explain handler error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
