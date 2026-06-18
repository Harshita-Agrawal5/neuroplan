import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { explainTopic, explainQuestion } from "./explainClient";

describe("explainClient", () => {
  beforeEach(() => {
    global.fetch = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("explainTopic posts mode='topic' with the right payload shape", async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => ({ explanation: "Some explanation" }),
    });

    const result = await explainTopic({ topic: "Kinematics", subject: "Physics", language: "english" });

    expect(global.fetch).toHaveBeenCalledWith(
      "/api/explain",
      expect.objectContaining({ method: "POST" })
    );
    const [, options] = global.fetch.mock.calls[0];
    const body = JSON.parse(options.body);
    expect(body.mode).toBe("topic");
    expect(body.topic).toBe("Kinematics");
    expect(result).toBe("Some explanation");
  });

  it("explainQuestion posts mode='question' with full question context", async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => ({ explanation: "Step by step solution" }),
    });

    await explainQuestion({
      topic: "Integrals",
      subject: "Maths",
      language: "hinglish",
      questionText: "What is the integral of x?",
      options: { A: "x", B: "x^2/2", C: "1", D: "0" },
      correctAnswer: "B",
      studentAnswer: "A",
    });

    const [, options] = global.fetch.mock.calls[0];
    const body = JSON.parse(options.body);
    expect(body.mode).toBe("question");
    expect(body.correctAnswer).toBe("B");
    expect(body.studentAnswer).toBe("A");
    expect(body.language).toBe("hinglish");
  });

  it("throws when the backend responds with a non-OK status", async () => {
    global.fetch.mockResolvedValue({ ok: false, status: 500 });
    await expect(explainTopic({ topic: "Kinematics", subject: "Physics", language: "english" })).rejects.toThrow();
  });

  it("throws when the backend returns no explanation field", async () => {
    global.fetch.mockResolvedValue({ ok: true, json: async () => ({}) });
    await expect(explainTopic({ topic: "Kinematics", subject: "Physics", language: "english" })).rejects.toThrow();
  });
});
