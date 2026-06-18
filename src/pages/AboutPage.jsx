import { Brain, Target, Zap, TrendingUp } from "lucide-react";
import { COLORS } from "../theme";
import { Card } from "../components/ui";

export default function AboutPage() {
  const pipeline = [
    { title: "Knowledge Graph", desc: "30 question slots mapped to 14 core JEE topics across Physics, Chemistry, and Maths.", icon: Brain, color: COLORS.teal },
    { title: "Scoring Engine", desc: "Applies real JEE marking (+4 / \u22121 / 0) and computes per-topic accuracy with full transparency.", icon: Target, color: COLORS.gold },
    { title: "Sprint Generator", desc: "Picks your top 3 weakest topics and builds a 30-minute, task-by-task daily plan.", icon: Zap, color: COLORS.purple },
    { title: "Readiness Score", desc: "A single 0\u2013100 number derived directly from your marks \u2014 no hidden weighting.", icon: TrendingUp, color: COLORS.coral },
  ];

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "50px 20px 80px" }}>
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 34, color: COLORS.textPrimary, marginBottom: 8 }}>
        About NeuroPlan
      </h1>
      <p style={{ fontFamily: "'Inter', sans-serif", color: COLORS.textMuted, fontSize: 15, lineHeight: 1.7, marginBottom: 32 }}>
        "Talent is Universal. Guidance is Not."
      </p>

      <Card accentColor={COLORS.coral} style={{ marginBottom: 32 }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 20, color: COLORS.textPrimary, marginTop: 0 }}>
          The Hard-Work Paradox
        </h2>
        <p style={{ fontFamily: "'Inter', sans-serif", color: COLORS.textBody, fontSize: 14.5, lineHeight: 1.8, margin: 0 }}>
          Every year, over 2.5 million students prepare for JEE, many studying 10\u201314 hours a day.
          Yet fewer than 2% qualify for JEE Advanced. The problem usually isn't effort \u2014 it's
          direction. Students keep revising topics they already know well, while genuine
          knowledge gaps quietly compound. NeuroPlan exists to close that gap: it tells you, with
          precision, what to study next \u2014 and why.
        </p>
      </Card>

      <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 22, color: COLORS.textPrimary, marginBottom: 16 }}>
        How the Pipeline Works
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
        {pipeline.map((p, i) => {
          const Icon = p.icon;
          return (
            <Card key={i} accentColor={p.color}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                <div style={{ width: 36, height: 36, borderRadius: 9, background: `${p.color}1A`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon size={18} color={p.color} />
                </div>
                <div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, color: COLORS.textPrimary, fontSize: 15, marginBottom: 4 }}>
                    {i + 1}. {p.title}
                  </div>
                  <div style={{ fontFamily: "'Inter', sans-serif", color: COLORS.textMuted, fontSize: 13.5, lineHeight: 1.6 }}>
                    {p.desc}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 22, color: COLORS.textPrimary, marginBottom: 16 }}>
        Tech Stack
      </h2>
      <Card accentColor={COLORS.teal} style={{ marginBottom: 32 }}>
        <ul style={{ paddingLeft: 18, margin: 0, fontFamily: "'Inter', sans-serif", color: COLORS.textBody, fontSize: 14, lineHeight: 1.9 }}>
          <li>React + Vite for the frontend</li>
          <li>Client-side knowledge graph and scoring engine \u2014 fully transparent, no AI involved in scoring</li>
          <li>A small Vercel serverless backend proxies all AI calls so the API key never reaches the browser</li>
          <li>Google Gemini (gemini-2.5-flash) for live, personalised AI tutoring and question generation</li>
          <li>lucide-react for iconography</li>
          <li>Google Fonts: Playfair Display (headings) and Inter (body)</li>
          <li>Vitest for unit testing the scoring and question-generation logic</li>
        </ul>
      </Card>

      <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 22, color: COLORS.textPrimary, marginBottom: 16 }}>
        Credits
      </h2>
      <Card accentColor={COLORS.purple} style={{ marginBottom: 32 }}>
        <p style={{ fontFamily: "'Inter', sans-serif", color: COLORS.textBody, fontSize: 14.5, lineHeight: 1.8, margin: 0 }}>
          Built by <strong style={{ color: COLORS.textPrimary }}>Harshita Agrawal</strong>, Solo Innovator | CS Student
          <br />
          Track 3 \u2014 Everyday AI Innovation \u2014 Redrob \u00d7 H2S AI Ideathon 2026
        </p>
      </Card>

      <Card accentColor={COLORS.teal} style={{ textAlign: "center" }}>
        <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, color: COLORS.textPrimary, lineHeight: 1.8, margin: 0, fontStyle: "italic" }}>
          "Every student in India deserves an AI that knows them. Not a generic app. Not recycled
          coaching material. A system that reads your mistakes, understands your gaps, and tells
          you exactly what to study next."
        </p>
      </Card>
    </div>
  );
}
