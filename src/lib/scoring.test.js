import { describe, it, expect } from "vitest";
import { scoreTest, readinessStatus, MARKS_CORRECT, MARKS_WRONG } from "./scoring";

// Helper to build a minimal fake question set spanning a couple of real
// topics from the knowledge graph, so we don't depend on the full 112-item
// bank for these tests.
function makeQuestions() {
  return [
    { id: 0, topic: "Kinematics", subject: "Physics", text: "q0", options: { A: "a", B: "b", C: "c", D: "d" }, correct: "A" },
    { id: 1, topic: "Kinematics", subject: "Physics", text: "q1", options: { A: "a", B: "b", C: "c", D: "d" }, correct: "B" },
    { id: 2, topic: "Mole Concept", subject: "Chemistry", text: "q2", options: { A: "a", B: "b", C: "c", D: "d" }, correct: "C" },
    { id: 3, topic: "Mole Concept", subject: "Chemistry", text: "q3", options: { A: "a", B: "b", C: "c", D: "d" }, correct: "D" },
    { id: 4, topic: "Integrals", subject: "Maths", text: "q4", options: { A: "a", B: "b", C: "c", D: "d" }, correct: "A" },
  ];
}

describe("scoreTest — marking scheme", () => {
  it("awards +4 for every correct answer", () => {
    const questions = makeQuestions();
    const answers = { 0: "A", 1: "B", 2: "C", 3: "D", 4: "A" }; // all correct
    const result = scoreTest(questions, answers);
    expect(result.totalMarksScored).toBe(5 * MARKS_CORRECT);
    expect(result.totalMarksPossible).toBe(5 * MARKS_CORRECT);
    expect(result.readiness).toBe(100);
  });

  it("deducts -1 for every wrong answer", () => {
    const questions = makeQuestions();
    const answers = { 0: "B", 1: "A", 2: "D", 3: "C", 4: "B" }; // all wrong
    const result = scoreTest(questions, answers);
    expect(result.totalMarksScored).toBe(5 * MARKS_WRONG);
  });

  it("awards 0 for skipped questions and they don't count toward accuracy", () => {
    const questions = makeQuestions();
    const answers = {}; // all skipped
    const result = scoreTest(questions, answers);
    expect(result.totalMarksScored).toBe(0);
    expect(result.readiness).toBe(0);
    const topicsInThisTest = new Set(questions.map((q) => q.topic));
    result.topicResults
      .filter((t) => topicsInThisTest.has(t.topic))
      .forEach((t) => {
        expect(t.accuracy).toBe(0);
        expect(t.skipped).toBeGreaterThan(0);
      });
  });

  it("clamps readiness score between 0 and 100 even with mostly-wrong answers", () => {
    const questions = makeQuestions();
    // all wrong -> raw percentage would be negative; must clamp to 0
    const answers = { 0: "B", 1: "A", 2: "D", 3: "C", 4: "B" };
    const result = scoreTest(questions, answers);
    expect(result.readiness).toBeGreaterThanOrEqual(0);
    expect(result.readiness).toBeLessThanOrEqual(100);
  });

  it("computes a mixed score correctly using the exact JEE formula", () => {
    const questions = makeQuestions();
    // 3 correct, 1 wrong, 1 skipped
    const answers = { 0: "A", 1: "B", 2: "C", 3: "A" /* wrong, correct is D */ };
    // question 4 skipped (not in answers)
    const result = scoreTest(questions, answers);
    const expectedMarks = 3 * MARKS_CORRECT + 1 * MARKS_WRONG + 0;
    expect(result.totalMarksScored).toBe(expectedMarks);
    const expectedReadiness = Math.round((expectedMarks / (5 * MARKS_CORRECT)) * 100);
    expect(result.readiness).toBe(expectedReadiness);
  });
});

describe("scoreTest — topic and subject breakdown", () => {
  it("groups results correctly by topic", () => {
    const questions = makeQuestions();
    const answers = { 0: "A", 1: "B" }; // both Kinematics questions correct
    const result = scoreTest(questions, answers);
    const kinematics = result.topicResults.find((t) => t.topic === "Kinematics");
    expect(kinematics.correct).toBe(2);
    expect(kinematics.accuracy).toBe(100);
  });

  it("groups results correctly by subject", () => {
    const questions = makeQuestions();
    const answers = { 2: "C", 3: "D" }; // both Mole Concept (Chemistry) correct
    const result = scoreTest(questions, answers);
    const chemistry = result.subjectResults.find((s) => s.subject === "Chemistry");
    expect(chemistry.correct).toBe(2);
    expect(chemistry.accuracy).toBe(100);
  });
});

describe("scoreTest — weak area detection", () => {
  it("marks a topic weak when accuracy is below 60%", () => {
    const questions = makeQuestions();
    // Kinematics: 1 correct, 1 wrong -> 50% accuracy -> weak
    const answers = { 0: "A", 1: "A" /* wrong, correct is B */ };
    const result = scoreTest(questions, answers);
    const kinematics = result.topicResults.find((t) => t.topic === "Kinematics");
    expect(kinematics.accuracy).toBe(50);
    expect(kinematics.isWeak).toBe(true);
  });

  it("marks a topic weak when wrong count exceeds correct count, even above 60% would not apply here but tests the OR condition", () => {
    const questions = [
      { id: 10, topic: "Kinematics", subject: "Physics", text: "q", options: { A: "a", B: "b", C: "c", D: "d" }, correct: "A" },
      { id: 11, topic: "Kinematics", subject: "Physics", text: "q", options: { A: "a", B: "b", C: "c", D: "d" }, correct: "A" },
      { id: 12, topic: "Kinematics", subject: "Physics", text: "q", options: { A: "a", B: "b", C: "c", D: "d" }, correct: "A" },
    ];
    // 1 correct, 2 wrong -> accuracy = 33.3%, also wrong > correct
    const answers = { 10: "A", 11: "B", 12: "C" };
    const result = scoreTest(questions, answers);
    const kinematics = result.topicResults.find((t) => t.topic === "Kinematics");
    expect(kinematics.wrong).toBeGreaterThan(kinematics.correct);
    expect(kinematics.isWeak).toBe(true);
  });

  it("does NOT mark a topic weak when accuracy is 60% or above and wrong <= correct", () => {
    const questions = [
      { id: 20, topic: "Integrals", subject: "Maths", text: "q", options: { A: "a", B: "b", C: "c", D: "d" }, correct: "A" },
      { id: 21, topic: "Integrals", subject: "Maths", text: "q", options: { A: "a", B: "b", C: "c", D: "d" }, correct: "A" },
      { id: 22, topic: "Integrals", subject: "Maths", text: "q", options: { A: "a", B: "b", C: "c", D: "d" }, correct: "A" },
      { id: 23, topic: "Integrals", subject: "Maths", text: "q", options: { A: "a", B: "b", C: "c", D: "d" }, correct: "A" },
      { id: 24, topic: "Integrals", subject: "Maths", text: "q", options: { A: "a", B: "b", C: "c", D: "d" }, correct: "A" },
    ];
    // 3 correct, 2 wrong -> 60% accuracy, wrong < correct -> NOT weak
    const answers = { 20: "A", 21: "A", 22: "A", 23: "B", 24: "B" };
    const result = scoreTest(questions, answers);
    const integrals = result.topicResults.find((t) => t.topic === "Integrals");
    expect(integrals.accuracy).toBe(60);
    expect(integrals.isWeak).toBe(false);
  });

  it("sorts weak areas from worst accuracy to least-worst", () => {
    const questions = [
      { id: 30, topic: "Kinematics", subject: "Physics", text: "q", options: { A: "a", B: "b", C: "c", D: "d" }, correct: "A" },
      { id: 31, topic: "Kinematics", subject: "Physics", text: "q", options: { A: "a", B: "b", C: "c", D: "d" }, correct: "A" },
      { id: 32, topic: "Mole Concept", subject: "Chemistry", text: "q", options: { A: "a", B: "b", C: "c", D: "d" }, correct: "A" },
      { id: 33, topic: "Mole Concept", subject: "Chemistry", text: "q", options: { A: "a", B: "b", C: "c", D: "d" }, correct: "A" },
    ];
    // Kinematics: 0/2 correct -> 0% accuracy (weak)
    // Mole Concept: 1/2 correct -> 50% accuracy (weak, but less bad)
    const answers = { 30: "B", 31: "C", 32: "A", 33: "B" };
    const result = scoreTest(questions, answers);
    expect(result.weakAreas[0].topic).toBe("Kinematics");
    expect(result.weakAreas[0].accuracy).toBeLessThanOrEqual(result.weakAreas[1].accuracy);
  });
});

describe("scoreTest — question review", () => {
  it("tags every question with the correct status: correct, wrong, or skipped", () => {
    const questions = makeQuestions();
    const answers = { 0: "A" /* correct */, 1: "A" /* wrong, correct is B */ };
    // questions 2, 3, 4 skipped
    const result = scoreTest(questions, answers);
    const byId = Object.fromEntries(result.questionReview.map((q) => [q.id, q]));
    expect(byId[0].status).toBe("correct");
    expect(byId[1].status).toBe("wrong");
    expect(byId[2].status).toBe("skipped");
    expect(byId[3].status).toBe("skipped");
    expect(byId[4].status).toBe("skipped");
  });

  it("records the student's given answer alongside the correct one", () => {
    const questions = makeQuestions();
    const answers = { 0: "B" };
    const result = scoreTest(questions, answers);
    const q0 = result.questionReview.find((q) => q.id === 0);
    expect(q0.given).toBe("B");
    expect(q0.correct).toBe("A");
  });
});

describe("readinessStatus", () => {
  it("returns 'Exam Ready' for scores >= 70", () => {
    expect(readinessStatus(70).label).toBe("Exam Ready");
    expect(readinessStatus(100).label).toBe("Exam Ready");
  });

  it("returns 'Getting There' for scores between 45 and 69", () => {
    expect(readinessStatus(45).label).toBe("Getting There");
    expect(readinessStatus(69).label).toBe("Getting There");
  });

  it("returns 'Needs Focus' for scores below 45", () => {
    expect(readinessStatus(0).label).toBe("Needs Focus");
    expect(readinessStatus(44).label).toBe("Needs Focus");
  });
});

describe("scoreTest — edge cases", () => {
  it("handles an empty question list without crashing", () => {
    const result = scoreTest([], {});
    expect(result.readiness).toBe(0);
    expect(result.questionReview).toEqual([]);
  });

  it("ignores answers for question ids that don't exist in the question list", () => {
    const questions = [makeQuestions()[0]];
    const answers = { 0: "A", 999: "B" }; // 999 doesn't correspond to any question
    expect(() => scoreTest(questions, answers)).not.toThrow();
  });
});
