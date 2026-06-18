import { useState, useCallback } from "react";
import { Sparkles, RotateCcw, Brain } from "lucide-react";
import { COLORS } from "../theme";
import { SecondaryButton, Spinner } from "./ui";
import { explainTopic, explainQuestion } from "../lib/explainClient";

function ExplainResultCard({ explanation, label }) {
  return (
    <div
      style={{
        marginTop: 10,
        background: "#0D1117",
        border: `1px solid ${COLORS.purple}44`,
        borderRadius: 10,
        padding: "14px 16px",
      }}
    >
      <div
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: "0.08em",
          color: COLORS.purple,
          marginBottom: 8,
          display: "flex",
          alignItems: "center",
          gap: 6,
        }}
      >
        <Brain size={13} /> {label}
      </div>
      <div
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 14,
          lineHeight: 1.7,
          color: COLORS.textBody,
          whiteSpace: "pre-wrap",
        }}
      >
        {explanation}
      </div>
    </div>
  );
}

function ExplainErrorBlock({ onRetry }) {
  return (
    <div>
      <p style={{ fontFamily: "'Inter', sans-serif", color: COLORS.coral, fontSize: 13, margin: "0 0 8px" }}>
        Couldn't fetch explanation right now.
      </p>
      <SecondaryButton onClick={onRetry} style={{ borderColor: COLORS.coral, color: COLORS.coral }}>
        <RotateCcw size={14} /> Try again
      </SecondaryButton>
    </div>
  );
}

export function AIExplainTopicCard({ topic, subject, language }) {
  const [state, setState] = useState("idle"); // idle | loading | done | error
  const [explanation, setExplanation] = useState("");

  const run = useCallback(async () => {
    setState("loading");
    try {
      const text = await explainTopic({ topic, subject, language });
      setExplanation(text);
      setState("done");
    } catch (_err) {
      setState("error");
    }
  }, [topic, subject, language]);

  if (state === "idle") {
    return (
      <SecondaryButton onClick={run} style={{ borderColor: COLORS.purple, color: COLORS.purple }}>
        <Sparkles size={15} /> AI Explain
      </SecondaryButton>
    );
  }
  if (state === "loading") {
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: "'Inter', sans-serif", fontSize: 13, color: COLORS.purple }}>
        <Spinner /> Thinking...
      </div>
    );
  }
  if (state === "error") {
    return <ExplainErrorBlock onRetry={run} />;
  }
  return <ExplainResultCard explanation={explanation} label="NEUROPLAN AI TUTOR" />;
}

export function AIExplainQuestionCard({ question, language }) {
  const [state, setState] = useState("idle");
  const [explanation, setExplanation] = useState("");

  const run = useCallback(async () => {
    setState("loading");
    try {
      const text = await explainQuestion({
        topic: question.topic,
        subject: question.subject,
        language,
        questionText: question.text,
        options: question.options,
        correctAnswer: question.correct,
        studentAnswer: question.given,
      });
      setExplanation(text);
      setState("done");
    } catch (_err) {
      setState("error");
    }
  }, [question, language]);

  if (state === "idle") {
    return (
      <SecondaryButton onClick={run} style={{ borderColor: COLORS.purple, color: COLORS.purple }}>
        <Sparkles size={15} /> Explain & Solve
      </SecondaryButton>
    );
  }
  if (state === "loading") {
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: "'Inter', sans-serif", fontSize: 13, color: COLORS.purple }}>
        <Spinner /> Thinking...
      </div>
    );
  }
  if (state === "error") {
    return <ExplainErrorBlock onRetry={run} />;
  }
  return <ExplainResultCard explanation={explanation} label="NEUROPLAN AI TUTOR \u2014 STRATEGY & SOLUTION" />;
}
