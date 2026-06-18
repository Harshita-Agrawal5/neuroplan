// Pure, deterministic scoring engine for NeuroPlan. No AI involved here —
// this is plain arithmetic following the real JEE marking scheme, kept in
// its own module specifically so it can be unit tested in isolation.

import { TOPICS, SUBJECT_ORDER } from "../data/questionBank";

export const MARKS_CORRECT = 4;
export const MARKS_WRONG = -1;
export const MARKS_SKIPPED = 0;
export const WEAK_ACCURACY_THRESHOLD = 60;

/**
 * Score a completed test.
 * @param {Array} questions - array of { id, topic, subject, text, options, correct }
 * @param {Object} answers - map of questionId -> chosen option key ("A"-"D"), or absent if skipped
 * @returns {Object} full scoring result used by the Results page
 */
export function scoreTest(questions, answers) {
  const topicStats = {};
  Object.keys(TOPICS).forEach((t) => {
    topicStats[t] = { correct: 0, wrong: 0, skipped: 0, subject: TOPICS[t].subject };
  });

  let totalMarksScored = 0;
  let totalMarksPossible = 0;

  questions.forEach((q) => {
    totalMarksPossible += MARKS_CORRECT;
    const given = answers[q.id];
    if (!given) {
      topicStats[q.topic].skipped += 1;
      totalMarksScored += MARKS_SKIPPED;
    } else if (given === q.correct) {
      topicStats[q.topic].correct += 1;
      totalMarksScored += MARKS_CORRECT;
    } else {
      topicStats[q.topic].wrong += 1;
      totalMarksScored += MARKS_WRONG;
    }
  });

  const readiness =
    totalMarksPossible > 0
      ? Math.round(Math.max(0, Math.min(100, (totalMarksScored / totalMarksPossible) * 100)))
      : 0;

  const topicResults = Object.entries(topicStats).map(([topic, s]) => {
    const attempted = s.correct + s.wrong;
    const accuracy = attempted > 0 ? Math.round((s.correct / attempted) * 1000) / 10 : 0;
    const isWeak = accuracy < WEAK_ACCURACY_THRESHOLD || s.wrong > s.correct;
    return { topic, ...s, accuracy, isWeak };
  });

  const subjectResults = SUBJECT_ORDER.map((subject) => {
    const topics = topicResults.filter((t) => t.subject === subject);
    const correct = topics.reduce((a, t) => a + t.correct, 0);
    const wrong = topics.reduce((a, t) => a + t.wrong, 0);
    const skipped = topics.reduce((a, t) => a + t.skipped, 0);
    const attempted = correct + wrong;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 1000) / 10 : 0;
    return { subject, correct, wrong, skipped, accuracy, total: correct + wrong + skipped };
  });

  const weakAreas = topicResults.filter((t) => t.isWeak).sort((a, b) => a.accuracy - b.accuracy);

  const questionReview = questions.map((q) => {
    const given = answers[q.id] || null;
    let status;
    if (!given) status = "skipped";
    else if (given === q.correct) status = "correct";
    else status = "wrong";
    return {
      id: q.id,
      topic: q.topic,
      subject: q.subject,
      text: q.text,
      options: q.options,
      correct: q.correct,
      given,
      status,
    };
  });

  return {
    readiness,
    totalMarksScored,
    totalMarksPossible,
    topicResults,
    subjectResults,
    weakAreas,
    questionReview,
  };
}

export function readinessStatus(score) {
  if (score >= 70) return { label: "Exam Ready", level: "good" };
  if (score >= 45) return { label: "Getting There", level: "medium" };
  return { label: "Needs Focus", level: "weak" };
}
