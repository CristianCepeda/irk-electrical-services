interface IrkLogoProps {
  /** "light" = ELECTRICAL SERVICES in white (for dark header backgrounds)
   *  "dark"  = ELECTRICAL SERVICES in navy (for light backgrounds) */
  variant?: "light" | "dark";
  className?: string;
}

const GREEN = "#1EC800";

// Proper lightning bolt polygon points for a ~24×40px bolt
// Origin sits at (58, 8) — placed between IRK text and the divider
const BOLT_POINTS = [
  [70, 8],   // top-right
  [58, 30],  // mid-left
  [66, 30],  // mid-right bump
  [54, 52],  // bottom-left
  [66, 32],  // back up mid-right
  [58, 32],  // back to mid-left
  [72, 10],  // close top
].map(([x, y]) => `${x},${y}`).join(" ");

export function IrkLogo({ variant = "light", className = "" }: IrkLogoProps) {
  const textColor = variant === "light" ? "#FFFFFF" : "#1C2B3A";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 230 56"
      aria-label="IRK Electrical Services"
      className={className}
      fill="none"
    >
      {/* ── IRK ── bold green, Impact-style */}
      <text
        x="0"
        y="46"
        fontFamily="'Arial Black', Impact, 'Franklin Gothic Heavy', sans-serif"
        fontWeight="900"
        fontSize="48"
        fill={GREEN}
        letterSpacing="-1"
      >
        IRK
      </text>

      {/* ── Lightning bolt ── overlapping right edge of IRK */}
      <polygon points={BOLT_POINTS} fill={GREEN} />

      {/* ── Thin divider ── */}
      <line x1="88" y1="8" x2="88" y2="50" stroke={GREEN} strokeWidth="1.5" opacity="0.35" />

      {/* ── ELECTRICAL ── */}
      <text
        x="96"
        y="27"
        fontFamily="'Arial Narrow', 'Arial', sans-serif"
        fontWeight="700"
        fontSize="14"
        fill={textColor}
        letterSpacing="2.5"
      >
        ELECTRICAL
      </text>

      {/* ── SERVICES ── */}
      <text
        x="96"
        y="46"
        fontFamily="'Arial Narrow', 'Arial', sans-serif"
        fontWeight="700"
        fontSize="14"
        fill={textColor}
        letterSpacing="2.5"
      >
        SERVICES
      </text>
    </svg>
  );
}
