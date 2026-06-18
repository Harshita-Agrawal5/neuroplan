// Thin client wrapper around POST /api/explain. Kept separate from UI
// components so it's easy to test and easy to swap providers later
// without touching any component code.

export async function explainTopic({ topic, subject, language }) {
  const response = await fetch("/api/explain", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mode: "topic", topic, subject, language }),
  });
  if (!response.ok) throw new Error(`explain (topic) failed: ${response.status}`);
  const data = await response.json();
  if (!data.explanation) throw new Error("explain (topic) returned no explanation");
  return data.explanation;
}

export async function explainQuestion({
  topic,
  subject,
  language,
  questionText,
  options,
  correctAnswer,
  studentAnswer,
}) {
  const response = await fetch("/api/explain", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      mode: "question",
      topic,
      subject,
      language,
      questionText,
      options,
      correctAnswer,
      studentAnswer,
    }),
  });
  if (!response.ok) throw new Error(`explain (question) failed: ${response.status}`);
  const data = await response.json();
  if (!data.explanation) throw new Error("explain (question) returned no explanation");
  return data.explanation;
}
