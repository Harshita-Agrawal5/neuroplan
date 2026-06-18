import { SkipForward, RotateCcw, Sparkles, ChevronRight } from "lucide-react";
import { COLORS, SUBJECT_COLOR, SUBJECT_ICON } from "../theme";
import { Card, SecondaryButton, PrimaryButton, Spinner } from "../components/ui";
import { SUBJECT_ORDER } from "../data/questionBank";

export default function TestPage({ questions, answers, onAnswer, onRegenerate, regenerating, onSubmit }) {
  const answeredCount = Object.keys(answers).length;
  const pct = questions.length > 0 ? Math.round((answeredCount / questions.length) * 100) : 0;

  const grouped = SUBJECT_ORDER.map((subject) => ({
    subject,
    items: questions.filter((q) => q.subject === subject),
  }));

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "40px 20px 80px" }}>
      <style>{`@keyframes neuroplan-spin { to { transform: rotate(360deg); } }`}</style>
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 32, color: COLORS.textPrimary, margin: "0 0 8px" }}>
          Diagnostic Mock Test
        </h1>
        <p style={{ fontFamily: "'Inter', sans-serif", color: COLORS.textMuted, fontSize: 14 }}>
          30 questions \u00b7 Physics, Chemistry, Maths \u00b7 Answer honestly for the most accurate Sprint Card.
        </p>
      </div>

      <div style={{ position: "sticky", top: 0, zIndex: 10, background: COLORS.bg, padding: "12px 0", marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontFamily: "'Inter', sans-serif", fontSize: 13, color: COLORS.textMuted }}>
          <span>Progress</span>
          <span style={{ color: COLORS.teal, fontWeight: 600 }}>{answeredCount} / {questions.length} answered</span>
        </div>
        <div style={{ height: 8, background: COLORS.card, borderRadius: 999, overflow: "hidden", border: `1px solid ${COLORS.border}` }}>
          <div
            style={{
              height: "100%",
              width: `${pct}%`,
              background: `linear-gradient(90deg, ${COLORS.teal}, ${COLORS.purple})`,
              borderRadius: 999,
              transition: "width 0.3s ease",
            }}
          />
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 10, marginBottom: 24, flexWrap: "wrap" }}>
        {regenerating && (
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: "'Inter', sans-serif", fontSize: 12.5, color: COLORS.purple }}>
            <Spinner size={13} /> Generating fresh questions with AI...
          </span>
        )}
        <SecondaryButton onClick={() => onRegenerate(false)} disabled={regenerating} title="Use the offline question bank instead of AI">
          <RotateCcw size={15} /> New Questions (Offline Bank)
        </SecondaryButton>
        <SecondaryButton onClick={() => onRegenerate(true)} disabled={regenerating} style={{ borderColor: COLORS.purple, color: COLORS.purple }}>
          <Sparkles size={15} /> New AI Questions
        </SecondaryButton>
      </div>

      {grouped.map(({ subject, items }) => {
        const Icon = SUBJECT_ICON[subject];
        const color = SUBJECT_COLOR[subject];
        return (
          <div key={subject} style={{ marginBottom: 40 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16, paddingBottom: 10, borderBottom: `1px solid ${COLORS.border}` }}>
              <Icon size={20} color={color} />
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 22, color: COLORS.textPrimary, margin: 0 }}>
                {subject}
              </h2>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: COLORS.textMuted, marginLeft: "auto" }}>
                {items.length} questions
              </span>
            </div>
            {items.map((q, idx) => (
              <Card key={q.id} accentColor={color} style={{ marginBottom: 14 }}>
                <div style={{ fontFamily: "'Inter', sans-serif", color: COLORS.textMuted, fontSize: 12, marginBottom: 8 }}>
                  {q.topic} \u00b7 Q{idx + 1}
                </div>
                <div style={{ fontFamily: "'Inter', sans-serif", color: COLORS.textPrimary, fontSize: 15.5, lineHeight: 1.6, marginBottom: 16, fontWeight: 500 }}>
                  {q.text}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 10 }}>
                  {Object.entries(q.options).map(([key, label]) => {
                    const selected = answers[q.id] === key;
                    return (
                      <button
                        key={key}
                        onClick={() => onAnswer(q.id, key)}
                        style={{
                          textAlign: "left",
                          padding: "12px 14px",
                          borderRadius: 8,
                          border: `1px solid ${selected ? color : COLORS.border}`,
                          background: selected ? `${color}1A` : "transparent",
                          color: selected ? color : COLORS.textBody,
                          fontFamily: "'Inter', sans-serif",
                          fontSize: 14,
                          fontWeight: selected ? 600 : 400,
                          cursor: "pointer",
                          display: "flex",
                          gap: 10,
                          alignItems: "flex-start",
                          transition: "all 0.15s ease",
                        }}
                      >
                        <span
                          style={{
                            flexShrink: 0,
                            width: 22,
                            height: 22,
                            borderRadius: 6,
                            border: `1px solid ${selected ? color : COLORS.border}`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 12,
                            fontWeight: 700,
                          }}
                        >
                          {key}
                        </span>
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
                <button
                  onClick={() => onAnswer(q.id, null)}
                  style={{
                    marginTop: 10,
                    background: "none",
                    border: "none",
                    color: COLORS.textMuted,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 12.5,
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: 0,
                  }}
                >
                  <SkipForward size={13} /> Skip this question
                </button>
              </Card>
            ))}
          </div>
        );
      })}

      <div style={{ textAlign: "center", marginTop: 20 }}>
        <PrimaryButton onClick={onSubmit} style={{ fontSize: 16, padding: "16px 40px" }}>
          Get My Results <ChevronRight size={18} />
        </PrimaryButton>
        <p style={{ fontFamily: "'Inter', sans-serif", color: COLORS.textMuted, fontSize: 12.5, marginTop: 10 }}>
          {questions.length - answeredCount > 0
            ? `${questions.length - answeredCount} question(s) unanswered \u2014 they'll be marked as skipped.`
            : "All questions answered. Good luck!"}
        </p>
      </div>
    </div>
  );
}
