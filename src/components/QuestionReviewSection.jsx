import { useState } from "react";
import { CheckCircle2, XCircle, SkipForward } from "lucide-react";
import { COLORS, SUBJECT_COLOR } from "../theme";
import { Card, Pill } from "./ui";
import { AIExplainQuestionCard } from "./AIExplain";

const REVIEW_STATUS_META = {
  correct: { label: "Correct", color: COLORS.teal, Icon: CheckCircle2 },
  wrong: { label: "Wrong", color: COLORS.coral, Icon: XCircle },
  skipped: { label: "Skipped", color: COLORS.gold, Icon: SkipForward },
};

export default function QuestionReviewSection({ questionReview, language }) {
  const [filter, setFilter] = useState("all"); // all | wrong | skipped | correct

  const filtered = questionReview.filter((q) => filter === "all" || q.status === filter);

  const filters = [
    { id: "all", label: `All (${questionReview.length})` },
    { id: "wrong", label: `Wrong (${questionReview.filter((q) => q.status === "wrong").length})` },
    { id: "skipped", label: `Skipped (${questionReview.filter((q) => q.status === "skipped").length})` },
    { id: "correct", label: `Correct (${questionReview.filter((q) => q.status === "correct").length})` },
  ];

  return (
    <div style={{ marginBottom: 36 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 8 }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 22, color: COLORS.textPrimary, margin: 0 }}>
          Question Review
        </h2>
        <div style={{ display: "flex", border: `1px solid ${COLORS.border}`, borderRadius: 8, overflow: "hidden", flexWrap: "wrap" }}>
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              style={{
                border: "none",
                padding: "6px 12px",
                fontFamily: "'Inter', sans-serif",
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
                background: filter === f.id ? `${COLORS.purple}22` : "transparent",
                color: filter === f.id ? COLORS.purple : COLORS.textMuted,
                whiteSpace: "nowrap",
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
      <p style={{ fontFamily: "'Inter', sans-serif", color: COLORS.textMuted, fontSize: 13.5, marginBottom: 16 }}>
        Every question from your test, with your answer vs the correct one. Click "Explain & Solve" for the concept, strategy, and step-by-step solution.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {filtered.map((q, idx) => {
          const meta = REVIEW_STATUS_META[q.status];
          const StatusIcon = meta.Icon;
          return (
            <Card key={q.id} accentColor={meta.color}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 8, marginBottom: 10 }}>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: SUBJECT_COLOR[q.subject], fontWeight: 600 }}>
                  {q.subject} \u00b7 {q.topic} \u00b7 Q{idx + 1}
                </div>
                <Pill color={meta.color}>
                  <StatusIcon size={12} /> {meta.label}
                </Pill>
              </div>
              <div style={{ fontFamily: "'Inter', sans-serif", color: COLORS.textPrimary, fontSize: 15, lineHeight: 1.6, marginBottom: 12, fontWeight: 500 }}>
                {q.text}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 8, marginBottom: 12 }}>
                {Object.entries(q.options).map(([key, label]) => {
                  const isCorrect = key === q.correct;
                  const isGiven = key === q.given;
                  let borderColor = COLORS.border;
                  let bg = "transparent";
                  let textColor = COLORS.textBody;
                  if (isCorrect) {
                    borderColor = COLORS.teal;
                    bg = `${COLORS.teal}1A`;
                    textColor = COLORS.teal;
                  } else if (isGiven && !isCorrect) {
                    borderColor = COLORS.coral;
                    bg = `${COLORS.coral}1A`;
                    textColor = COLORS.coral;
                  }
                  return (
                    <div
                      key={key}
                      style={{
                        padding: "10px 12px",
                        borderRadius: 8,
                        border: `1px solid ${borderColor}`,
                        background: bg,
                        color: textColor,
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 13.5,
                        fontWeight: isCorrect || isGiven ? 600 : 400,
                        display: "flex",
                        gap: 8,
                        alignItems: "flex-start",
                      }}
                    >
                      <span style={{ flexShrink: 0, fontWeight: 700 }}>{key})</span>
                      <span style={{ flex: 1 }}>{label}</span>
                      {isCorrect && <CheckCircle2 size={14} style={{ flexShrink: 0, marginTop: 1 }} />}
                      {isGiven && !isCorrect && <XCircle size={14} style={{ flexShrink: 0, marginTop: 1 }} />}
                    </div>
                  );
                })}
              </div>
              <AIExplainQuestionCard key={`${q.id}-${language}`} question={q} language={language} />
            </Card>
          );
        })}
      </div>
    </div>
  );
}
