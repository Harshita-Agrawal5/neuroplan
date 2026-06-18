import { Atom, FlaskConical, Sigma } from "lucide-react";

export const COLORS = {
  bg: "#0D1117",
  card: "#161B22",
  border: "#21262D",
  teal: "#00D9C5",
  purple: "#6C63FF",
  gold: "#FFD166",
  coral: "#FF6584",
  textPrimary: "#FFFFFF",
  textBody: "#CCD6F6",
  textMuted: "#8892B0",
};

export const SUBJECT_COLOR = {
  Physics: COLORS.teal,
  Chemistry: COLORS.gold,
  Maths: COLORS.purple,
};

export const SUBJECT_ICON = {
  Physics: Atom,
  Chemistry: FlaskConical,
  Maths: Sigma,
};
