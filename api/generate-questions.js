// POST /api/generate-questions
// Body: { topicCounts: { "Kinematics": 2, "Mole Concept": 2, ... } }
// Response: { questions: { "Kinematics": [ {text, options, correct}, ... ] } }
//
// This function is the ONLY place the Gemini API key is used. The key
// lives in the GEMINI_API_KEY environment variable on Vercel and is never
// sent to the browser. The frontend calls this endpoint, not Google
// directly — that's the whole point of having a backend at all here.

const GEMINI_MODEL = "gemini-2.5-flash";
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

// Very small in-memory rate limiter. Resets when the serverless instance
// cold-starts, so it's not perfectly global across all instances — but it
// meaningfully blunts naive abuse of a publicly reachable endpoint without
// needing a separate database just for this hackathon-scale project.
const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 10;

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

const questionSchema = {
  type: "object",
  properties: {
    text: { type: "string" },
    options: {
      type: "object",
      properties: {
        A: { type: "string" },
        B: { type: "string" },
        C: { type: "string" },
        D: { type: "string" },
      },
      required: ["A", "B", "C", "D"],
    },
    correct: { type: "string", enum: ["A", "B", "C", "D"] },
  },
  required: ["text", "options", "correct"],
};

function buildSchema(topicNames) {
  const properties = {};
  topicNames.forEach((topic) => {
    properties[topic] = { type: "array", items: questionSchema };
  });
  return { type: "object", properties, required: topicNames };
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

  const { topicCounts } = req.body || {};
  if (!topicCounts || typeof topicCounts !== "object" || Object.keys(topicCounts).length === 0) {
    return res.status(400).json({ error: "topicCounts is required" });
  }

  const topicNames = Object.keys(topicCounts);
  const topicListText = topicNames
    .map((topic) => `- ${topic}: ${topicCounts[topic]} question(s)`)
    .join("\n");

  const prompt = `Generate fresh JEE Main level multiple choice questions for an Indian JEE aspirant practice test. For each topic below, write exactly the requested number of NEW, original questions (vary numbers and phrasing each time, do not reuse a single canonical textbook example verbatim):

${topicListText}

Each question must be solvable using standard JEE-level formulas, have exactly 4 distinct options labeled A-D, and the "correct" field must exactly match the truly correct option's letter. Double-check your arithmetic before finalizing each "correct" answer.`;

  try {
    const geminiResponse = await fetch(`${GEMINI_URL}?key=${apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema: buildSchema(topicNames),
          maxOutputTokens: 8192,
        },
      }),
    });

    if (!geminiResponse.ok) {
      const errText = await geminiResponse.text();
      console.error("Gemini API error:", geminiResponse.status, errText);
      return res.status(502).json({ error: "Upstream AI provider error" });
    }

    const data = await geminiResponse.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) {
      return res.status(502).json({ error: "Empty response from AI provider" });
    }

    let questions;
    try {
      questions = JSON.parse(rawText);
    } catch (parseErr) {
      console.error("Failed to parse Gemini JSON:", parseErr, rawText);
      return res.status(502).json({ error: "AI provider returned invalid JSON" });
    }

    return res.status(200).json({ questions });
  } catch (err) {
    console.error("generate-questions handler error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
