// Builds the 30-question test, either from the fixed offline bank or by
// asking the backend (which talks to Gemini) for fresh AI-generated
// questions, with per-question validation and fallback to the bank.

import { TOPICS, SUBJECT_ORDER, QUESTION_BANK } from "../data/questionBank";

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function groupBySubject(slots) {
  const bySubject = { Physics: [], Chemistry: [], Maths: [] };
  slots.forEach((s) => bySubject[s.subject].push(s));
  Object.keys(bySubject).forEach((sub) => {
    bySubject[sub] = shuffle(bySubject[sub]);
  });
  return SUBJECT_ORDER.flatMap((sub) => bySubject[sub]);
}

/**
 * Build a test entirely from the curated offline bank: for each topic, pick
 * the required number of questions from its 8-question bank, no repeats
 * within this attempt.
 */
export function generateBankTest() {
  const slots = [];
  let qid = 0;
  Object.entries(TOPICS).forEach(([topic, info]) => {
    const bank = shuffle(QUESTION_BANK[topic]);
    for (let i = 0; i < info.slots; i++) {
      slots.push({
        id: qid++,
        topic,
        subject: info.subject,
        ...bank[i],
      });
    }
  });
  return groupBySubject(slots);
}

/**
 * Structural validation for a single AI-generated question. Does NOT
 * verify mathematical/factual correctness — only that the shape is usable:
 * real question text, exactly 4 labeled options with real text, and a
 * "correct" field that's actually one of A/B/C/D.
 */
export function isValidQuestion(q) {
  return Boolean(
    q &&
      typeof q.text === "string" &&
      q.text.trim().length > 0 &&
      q.options &&
      ["A", "B", "C", "D"].every(
        (k) => typeof q.options[k] === "string" && q.options[k].trim().length > 0
      ) &&
      ["A", "B", "C", "D"].includes(q.correct)
  );
}

/**
 * Given the raw topic->questions[] map returned by the AI (already
 * JSON-parsed), build a full 30-question test. Any missing or invalid
 * question for a given topic/slot silently falls back to an unused
 * question from that topic's offline bank.
 */
export function buildTestFromAIResponse(parsedTopics) {
  const topicCounts = {};
  Object.entries(TOPICS).forEach(([topic, info]) => {
    topicCounts[topic] = info.slots;
  });

  let qid = 0;
  const slots = [];
  const remainingByTopic = {};
  Object.keys(TOPICS).forEach((topic) => {
    remainingByTopic[topic] = shuffle(QUESTION_BANK[topic]).slice();
  });

  Object.entries(topicCounts).forEach(([topic, count]) => {
    const aiQuestions = Array.isArray(parsedTopics?.[topic]) ? parsedTopics[topic] : [];
    for (let i = 0; i < count; i++) {
      const candidate = aiQuestions[i];
      let q;
      if (isValidQuestion(candidate)) {
        q = candidate;
      } else {
        q = remainingByTopic[topic].shift() || QUESTION_BANK[topic][0];
      }
      slots.push({
        id: qid++,
        topic,
        subject: TOPICS[topic].subject,
        text: q.text,
        options: q.options,
        correct: q.correct,
      });
    }
  });

  return groupBySubject(slots);
}

/**
 * Calls our own backend (/api/generate-questions), which talks to Gemini
 * server-side so the API key never reaches the browser. Throws on network
 * failure; callers should catch and fall back to generateBankTest().
 */
export async function fetchAIGeneratedTest() {
  const topicCounts = {};
  Object.entries(TOPICS).forEach(([topic, info]) => {
    topicCounts[topic] = info.slots;
  });

  const response = await fetch("/api/generate-questions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ topicCounts }),
  });

  if (!response.ok) throw new Error(`generate-questions failed: ${response.status}`);
  const data = await response.json();
  return buildTestFromAIResponse(data.questions || {});
}

/**
 * Public entry point. Defaults to AI-generated questions (server-proxied),
 * with the offline bank as a safety net on any failure. Pass useAI=false to
 * skip the AI call entirely.
 */
export async function generateTest(useAI = true) {
  if (!useAI) return generateBankTest();
  try {
    return await fetchAIGeneratedTest();
  } catch (_err) {
    return generateBankTest();
  }
}
