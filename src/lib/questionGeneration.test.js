import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  generateBankTest,
  isValidQuestion,
  buildTestFromAIResponse,
  fetchAIGeneratedTest,
  generateTest,
} from "./questionGeneration";
import { TOPICS } from "../data/questionBank";

describe("generateBankTest", () => {
  it("always returns exactly 30 questions", () => {
    const test = generateBankTest();
    expect(test).toHaveLength(30);
  });

  it("respects the slot count defined for every topic", () => {
    const test = generateBankTest();
    Object.entries(TOPICS).forEach(([topic, info]) => {
      const count = test.filter((q) => q.topic === topic).length;
      expect(count).toBe(info.slots);
    });
  });

  it("never repeats the exact same question text within one topic in a single attempt", () => {
    const test = generateBankTest();
    const byTopic = {};
    test.forEach((q) => {
      byTopic[q.topic] = byTopic[q.topic] || [];
      byTopic[q.topic].push(q.text);
    });
    Object.values(byTopic).forEach((texts) => {
      expect(new Set(texts).size).toBe(texts.length);
    });
  });

  it("produces a different order on repeated calls (randomization sanity check)", () => {
    const a = generateBankTest().map((q) => q.text).join("|");
    const b = generateBankTest().map((q) => q.text).join("|");
    // Not a strict guarantee (could theoretically collide), but with 112
    // questions and shuffling, identical output on both calls is
    // astronomically unlikely and would indicate a randomization bug.
    expect(a === b).toBe(false);
  });
});

describe("isValidQuestion", () => {
  const validQ = {
    text: "What is 2 + 2?",
    options: { A: "3", B: "4", C: "5", D: "6" },
    correct: "B",
  };

  it("accepts a well-formed question", () => {
    expect(isValidQuestion(validQ)).toBe(true);
  });

  it("rejects null or undefined", () => {
    expect(isValidQuestion(null)).toBe(false);
    expect(isValidQuestion(undefined)).toBe(false);
  });

  it("rejects a question with empty text", () => {
    expect(isValidQuestion({ ...validQ, text: "" })).toBe(false);
    expect(isValidQuestion({ ...validQ, text: "   " })).toBe(false);
  });

  it("rejects a question missing an option", () => {
    const broken = { ...validQ, options: { A: "3", B: "4", C: "5" } }; // no D
    expect(isValidQuestion(broken)).toBe(false);
  });

  it("rejects a question with an empty option value", () => {
    const broken = { ...validQ, options: { A: "3", B: "4", C: "5", D: "" } };
    expect(isValidQuestion(broken)).toBe(false);
  });

  it("rejects a question whose 'correct' field isn't A/B/C/D", () => {
    expect(isValidQuestion({ ...validQ, correct: "E" })).toBe(false);
    expect(isValidQuestion({ ...validQ, correct: "" })).toBe(false);
    expect(isValidQuestion({ ...validQ, correct: undefined })).toBe(false);
  });
});

describe("buildTestFromAIResponse — the safety-net behavior", () => {
  it("uses AI-provided questions when they're valid", () => {
    const fakeAIResponse = {};
    Object.entries(TOPICS).forEach(([topic, info]) => {
      fakeAIResponse[topic] = Array.from({ length: info.slots }, (_, i) => ({
        text: `AI question ${i} for ${topic}`,
        options: { A: "a", B: "b", C: "c", D: "d" },
        correct: "A",
      }));
    });

    const test = buildTestFromAIResponse(fakeAIResponse);
    expect(test).toHaveLength(30);
    // every question should be the AI-provided one, not a bank fallback
    test.forEach((q) => {
      expect(q.text.startsWith("AI question")).toBe(true);
    });
  });

  it("falls back to the bank for a topic the AI completely omitted", () => {
    const fakeAIResponse = {}; // AI returned nothing for any topic
    const test = buildTestFromAIResponse(fakeAIResponse);
    expect(test).toHaveLength(30);
    // none of these should be "AI question..." since none were provided
    test.forEach((q) => {
      expect(q.text.startsWith("AI question")).toBe(false);
    });
  });

  it("falls back per-question when the AI gives an invalid item mixed with valid ones", () => {
    const fakeAIResponse = {
      Kinematics: [
        { text: "Good AI question", options: { A: "a", B: "b", C: "c", D: "d" }, correct: "A" },
        { text: "Broken question", options: { A: "a", B: "b" } }, // missing C, D, correct
      ],
    };
    const test = buildTestFromAIResponse(fakeAIResponse);
    const kinematicsQs = test.filter((q) => q.topic === "Kinematics");
    expect(kinematicsQs).toHaveLength(TOPICS.Kinematics.slots);
    const texts = kinematicsQs.map((q) => q.text);
    // the valid AI question should be used somewhere in this topic's slots
    expect(texts).toContain("Good AI question");
    // the broken question should never appear verbatim
    expect(texts).not.toContain("Broken question");
    // every slot must still have real, non-empty text (the fallback filled it in)
    texts.forEach((t) => expect(t.length).toBeGreaterThan(0));
  });

  it("never produces a test with fewer than 30 questions even with a totally empty AI response", () => {
    const test = buildTestFromAIResponse(null);
    expect(test).toHaveLength(30);
  });
});

describe("fetchAIGeneratedTest", () => {
  beforeEach(() => {
    global.fetch = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("calls the backend proxy endpoint, not the AI provider directly", async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => ({ questions: {} }),
    });
    await fetchAIGeneratedTest();
    expect(global.fetch).toHaveBeenCalledWith(
      "/api/generate-questions",
      expect.objectContaining({ method: "POST" })
    );
  });

  it("throws when the backend responds with a non-OK status", async () => {
    global.fetch.mockResolvedValue({ ok: false, status: 500 });
    await expect(fetchAIGeneratedTest()).rejects.toThrow();
  });
});

describe("generateTest — top-level fallback behavior", () => {
  beforeEach(() => {
    global.fetch = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns a valid 30-question bank test when useAI is false, without calling fetch", async () => {
    const test = await generateTest(false);
    expect(test).toHaveLength(30);
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it("falls back to the bank test if the AI backend call throws", async () => {
    global.fetch.mockRejectedValue(new Error("network down"));
    const test = await generateTest(true);
    expect(test).toHaveLength(30);
  });

  it("uses the AI path successfully when the backend responds normally", async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        questions: {
          Kinematics: [
            { text: "AI Q", options: { A: "a", B: "b", C: "c", D: "d" }, correct: "A" },
            { text: "AI Q2", options: { A: "a", B: "b", C: "c", D: "d" }, correct: "B" },
          ],
        },
      }),
    });
    const test = await generateTest(true);
    expect(test).toHaveLength(30);
    const kinematicsQs = test.filter((q) => q.topic === "Kinematics");
    expect(kinematicsQs.map((q) => q.text)).toContain("AI Q");
  });
});
