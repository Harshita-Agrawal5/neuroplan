import { useState } from "react";
import { CheckCircle2, XCircle, SkipForward, Award, RotateCcw, Printer, Sparkles } from "lucide-react";
import { COLORS, SUBJECT_COLOR, SUBJECT_ICON } from "../theme";
import { Card, Pill, PrimaryButton, SecondaryButton, Spinner } from "../components/ui";
import { readinessStatus } from "../lib/scoring";
import { SPRINT_TASKS } from "../data/questionBank";
import ReadinessRing, { STATUS_COLOR } from "../components/ReadinessRing";
import { AIExplainTopicCard } from "../components/AIExplain";
import QuestionReviewSection from "../components/QuestionReviewSection";

export default function ResultsPage({ result, studentName, onRetake, regenerating }) {
  const status = readinessStatus(result.readiness);
  const statusColor = STATUS_COLOR[status.level];
  const topThreeWeak = result.weakAreas.slice(0, 3);
  const [language, setLanguage] = useState("english"); // english | hinglish

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 20px 80px" }}>
      <style>{`@keyframes neuroplan-spin { to { transform: rotate(360deg); } }`}</style>

      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <Pill color={statusColor}>{status.label}</Pill>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 30, color: COLORS.textPrimary, margin: "14px 0 4px" }}>
          Your Readiness Score
        </h1>
        <ReadinessRing score={result.readiness} />
        <p style={{ fontFamily: "'Inter', sans-serif", color: COLORS.textMuted, fontSize: 13.5, marginTop: 12 }}>
          Calculated as: (total marks scored \u00f7 total marks possible) \u00d7 100, with JEE-pattern marking (+4 / \u22121 / 0).
          <br />
          You scored <strong style={{ color: COLORS.textPrimary }}>{result.totalMarksScored}</strong> out of{" "}
          <strong style={{ color: COLORS.textPrimary }}>{result.totalMarksPossible}</strong> marks.
        </p>
      </div>

      <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 22, color: COLORS.textPrimary, marginBottom: 16 }}>
        Subject Breakdown
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16, marginBottom: 36 }}>
        {result.subjectResults.map((s) => {
          const Icon = SUBJECT_ICON[s.subject];
          const color = SUBJECT_COLOR[s.subject];
          return (
            <Card key={s.subject} accentColor={color}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                <Icon size={18} color={color} />
                <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, color: COLORS.textPrimary }}>{s.subject}</span>
                <span style={{ marginLeft: "auto", fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 22, color }}>
                  {s.accuracy}%
                </span>
              </div>
              <div style={{ height: 6, background: COLORS.border, borderRadius: 999, overflow: "hidden", marginBottom: 10 }}>
                <div style={{ height: "100%", width: `${s.accuracy}%`, background: color, borderRadius: 999 }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "'Inter', sans-serif", fontSize: 12.5, color: COLORS.textMuted }}>
                <span><CheckCircle2 size={12} style={{ verticalAlign: -2, marginRight: 3 }} color={COLORS.teal} />{s.correct} correct</span>
                <span><XCircle size={12} style={{ verticalAlign: -2, marginRight: 3 }} color={COLORS.coral} />{s.wrong} wrong</span>
                <span><SkipForward size={12} style={{ verticalAlign: -2, marginRight: 3 }} />{s.skipped} skipped</span>
              </div>
            </Card>
          );
        })}
      </div>

      <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 22, color: COLORS.textPrimary, marginBottom: 16 }}>
        Topic-Level Performance
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12, marginBottom: 36 }}>
        {result.topicResults.map((t) => {
          const borderColor = t.accuracy >= 70 ? COLORS.teal : t.accuracy >= 45 ? COLORS.gold : COLORS.coral;
          return (
            <Card key={t.topic} accentColor={borderColor} style={{ padding: "14px 16px" }}>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: SUBJECT_COLOR[t.subject], fontWeight: 600, marginBottom: 4 }}>
                {t.subject}
              </div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, color: COLORS.textPrimary, fontSize: 14, marginBottom: 8 }}>
                {t.topic}
              </div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 24, color: borderColor }}>
                {t.accuracy}%
              </div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11.5, color: COLORS.textMuted, marginTop: 4 }}>
                {t.correct}c \u00b7 {t.wrong}w \u00b7 {t.skipped}s
              </div>
            </Card>
          );
        })}
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 12, marginBottom: 8 }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 22, color: COLORS.textPrimary, margin: 0 }}>
          Weak Areas
        </h2>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12.5, color: COLORS.textMuted }}>AI Explain language:</span>
          <div style={{ display: "flex", border: `1px solid ${COLORS.border}`, borderRadius: 8, overflow: "hidden" }}>
            {[{ id: "english", label: "English" }, { id: "hinglish", label: "Hinglish" }].map((opt) => (
              <button
                key={opt.id}
                onClick={() => setLanguage(opt.id)}
                style={{
                  border: "none",
                  padding: "6px 14px",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 12.5,
                  fontWeight: 600,
                  cursor: "pointer",
                  background: language === opt.id ? `${COLORS.purple}22` : "transparent",
                  color: language === opt.id ? COLORS.purple : COLORS.textMuted,
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <p style={{ fontFamily: "'Inter', sans-serif", color: COLORS.textMuted, fontSize: 13.5, marginBottom: 16 }}>
        Topics where accuracy is below 60%, sorted weakest first. Click "AI Explain" for a quick concept refresher.
      </p>
      {result.weakAreas.length === 0 ? (
        <Card accentColor={COLORS.teal} style={{ marginBottom: 36, textAlign: "center" }}>
          <p style={{ fontFamily: "'Inter', sans-serif", color: COLORS.textBody, margin: 0 }}>
            No weak areas detected \u2014 strong performance across the board! Keep practicing to maintain consistency.
          </p>
        </Card>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 36 }}>
          {result.weakAreas.map((t) => (
            <Card key={t.topic} accentColor={COLORS.coral}>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: SUBJECT_COLOR[t.subject], fontWeight: 600 }}>
                    {t.subject}
                  </div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, color: COLORS.textPrimary, fontSize: 16 }}>
                    {t.topic}
                  </div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12.5, color: COLORS.textMuted, marginTop: 4 }}>
                    Accuracy: <strong style={{ color: COLORS.coral }}>{t.accuracy}%</strong> \u00b7 {t.correct} correct, {t.wrong} wrong, {t.skipped} skipped
                  </div>
                </div>
                <AIExplainTopicCard key={`${t.topic}-${language}`} topic={t.topic} subject={t.subject} language={language} />
              </div>
            </Card>
          ))}
        </div>
      )}

      <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 22, color: COLORS.textPrimary, marginBottom: 8 }}>
        Your Sprint Card
      </h2>
      <p style={{ fontFamily: "'Inter', sans-serif", color: COLORS.textMuted, fontSize: 13.5, marginBottom: 16 }}>
        Your focused 30-minute daily plan, built from your top 3 weakest topics.
      </p>
      {topThreeWeak.length === 0 ? (
        <Card accentColor={COLORS.purple} style={{ marginBottom: 36, textAlign: "center" }}>
          <p style={{ fontFamily: "'Inter', sans-serif", color: COLORS.textBody, margin: 0 }}>
            You're performing well everywhere! Use your 30 minutes today for a full mixed revision \u2014 pick one topic from each subject and solve 5 problems.
          </p>
        </Card>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16, marginBottom: 36 }}>
          {topThreeWeak.map((t, i) => (
            <Card key={t.topic} accentColor={COLORS.purple}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                <Award size={16} color={COLORS.purple} />
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: COLORS.textMuted, fontWeight: 600, letterSpacing: "0.06em" }}>
                  PRIORITY {i + 1}
                </span>
              </div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, color: COLORS.textPrimary, fontSize: 16, marginBottom: 12 }}>
                {t.topic}
              </div>
              <ol style={{ paddingLeft: 18, margin: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                {SPRINT_TASKS[t.topic].map((task, idx) => (
                  <li key={idx} style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: COLORS.textBody, lineHeight: 1.6 }}>
                    {task}
                  </li>
                ))}
              </ol>
            </Card>
          ))}
        </div>
      )}

      <QuestionReviewSection questionReview={result.questionReview} language={language} />

      <Card accentColor={COLORS.teal} style={{ textAlign: "center", marginBottom: 32 }}>
        <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: COLORS.textPrimary, margin: 0, fontWeight: 700 }}>
          Keep going, {studentName || "Champ"}. \uD83D\uDCAA
        </p>
      </Card>

      <div style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
        {regenerating && (
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: "'Inter', sans-serif", fontSize: 12.5, color: COLORS.purple }}>
            <Spinner size={13} /> Generating fresh questions with AI...
          </span>
        )}
        <PrimaryButton onClick={() => onRetake(true)} disabled={regenerating}>
          <Sparkles size={16} /> Take Another Test
        </PrimaryButton>
        <SecondaryButton onClick={() => onRetake(false)} disabled={regenerating} title="Use the offline question bank instead of AI">
          <RotateCcw size={16} /> Retake (Offline Bank)
        </SecondaryButton>
        <SecondaryButton onClick={() => window.print()}>
          <Printer size={16} /> Print Report
        </SecondaryButton>
      </div>
    </div>
  );
}
