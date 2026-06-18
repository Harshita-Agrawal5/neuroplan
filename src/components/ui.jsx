import { COLORS } from "../theme";

export function Pill({ children, color }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        fontSize: 12,
        fontWeight: 600,
        padding: "4px 10px",
        borderRadius: 999,
        background: `${color}22`,
        color,
        border: `1px solid ${color}55`,
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {children}
    </span>
  );
}

export function Card({ children, accentColor, style }) {
  return (
    <div
      style={{
        background: COLORS.card,
        border: `1px solid ${COLORS.border}`,
        borderLeft: accentColor ? `4px solid ${accentColor}` : `1px solid ${COLORS.border}`,
        borderRadius: 12,
        padding: "20px 22px",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function PrimaryButton({ children, onClick, style, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        background: disabled ? "#2a3140" : COLORS.teal,
        color: disabled ? COLORS.textMuted : "#04342C",
        border: "none",
        borderRadius: 10,
        padding: "13px 28px",
        fontFamily: "'Inter', sans-serif",
        fontWeight: 600,
        fontSize: 15,
        cursor: disabled ? "not-allowed" : "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        transition: "transform 0.15s ease, opacity 0.15s ease",
        ...style,
      }}
      onMouseDown={(e) => {
        if (!disabled) e.currentTarget.style.transform = "scale(0.97)";
      }}
      onMouseUp={(e) => {
        e.currentTarget.style.transform = "scale(1)";
      }}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({ children, onClick, style, disabled, title }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      style={{
        background: "transparent",
        color: disabled ? COLORS.textMuted : COLORS.textBody,
        border: `1px solid ${COLORS.border}`,
        borderRadius: 10,
        padding: "12px 24px",
        fontFamily: "'Inter', sans-serif",
        fontWeight: 600,
        fontSize: 14,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.6 : 1,
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        ...style,
      }}
    >
      {children}
    </button>
  );
}

export function Spinner({ color = COLORS.purple, size = 14 }) {
  return (
    <span
      style={{
        width: size,
        height: size,
        border: `2px solid ${color}55`,
        borderTopColor: color,
        borderRadius: "50%",
        display: "inline-block",
        animation: "neuroplan-spin 0.8s linear infinite",
      }}
    />
  );
}
