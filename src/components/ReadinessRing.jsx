import { COLORS } from "../theme";
import { readinessStatus } from "../lib/scoring";

const STATUS_COLOR = {
  good: COLORS.teal,
  medium: COLORS.gold,
  weak: COLORS.coral,
};

export default function ReadinessRing({ score }) {
  const status = readinessStatus(score);
  const color = STATUS_COLOR[status.level];
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div style={{ position: "relative", width: 200, height: 200, margin: "0 auto" }}>
      <svg width="200" height="200" viewBox="0 0 200 200" style={{ transform: "rotate(-90deg)" }}>
        <circle cx="100" cy="100" r={radius} fill="none" stroke={COLORS.border} strokeWidth="14" />
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="14"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 1s ease" }}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900, fontSize: 48, color }}>{score}</div>
        <div style={{ fontFamily: "'Inter', sans-serif", color: COLORS.textMuted, fontSize: 12 }}>/ 100</div>
      </div>
    </div>
  );
}

export { STATUS_COLOR };
