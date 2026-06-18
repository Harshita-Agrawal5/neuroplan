import { Brain } from "lucide-react";
import { COLORS } from "../theme";

export default function NavBar({ page, setPage, onHomeClick }) {
  const links = [
    { id: "home", label: "Home" },
    { id: "test", label: "Test" },
    { id: "about", label: "About" },
  ];
  return (
    <div
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(13,17,23,0.85)",
        backdropFilter: "blur(8px)",
        borderBottom: `1px solid ${COLORS.border}`,
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div
          onClick={onHomeClick}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 800,
            fontSize: 20,
            color: COLORS.textPrimary,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <Brain size={20} color={COLORS.teal} /> NeuroPlan
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => setPage(l.id)}
              style={{
                background: page === l.id ? `${COLORS.teal}1A` : "transparent",
                color: page === l.id ? COLORS.teal : COLORS.textMuted,
                border: "none",
                borderRadius: 8,
                padding: "8px 16px",
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: 13.5,
                cursor: "pointer",
              }}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
