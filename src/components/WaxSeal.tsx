interface WaxSealProps {
  size?: number;
  animate?: boolean;
  className?: string;
}

export function WaxSeal({
  size = 58,
  animate = false,
  className = "",
}: WaxSealProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      aria-hidden="true"
      className={`${animate ? "animate-wax-stamp" : ""} drop-shadow-[0_6px_12px_rgba(68,12,16,0.42)] ${className}`}
    >
      <defs>
        <radialGradient id="waxBody" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#de444b" />
          <stop offset="55%" stopColor="#b8292f" />
          <stop offset="100%" stopColor="#6f1116" />
        </radialGradient>
        <radialGradient id="waxInner" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#9c1b21" />
          <stop offset="100%" stopColor="#c73239" />
        </radialGradient>
      </defs>

      {/* Borde orgánico de lacre */}
      <path
        d="M40 4 C46 4 50 7 55 7 C61 7 66 11 69 16 C73 21 76 26 75 33 C77 39 76 46 73 52 C71 58 68 65 61 68 C56 72 50 75 43 75 C36 77 29 75 24 71 C17 69 12 64 9 57 C5 51 4 44 6 37 C4 30 7 23 11 18 C14 12 20 8 27 7 C32 5 35 4 40 4 Z"
        fill="url(#waxBody)"
      />

      {/* Relieve circular interno */}
      <circle
        cx="40"
        cy="40"
        r="24"
        fill="url(#waxInner)"
        stroke="rgba(255, 224, 185, 0.35)"
        strokeWidth="1.5"
      />
      <circle
        cx="40"
        cy="40"
        r="20"
        fill="none"
        stroke="rgba(75, 10, 14, 0.48)"
        strokeWidth="1.2"
      />

      {/* Monograma S.C. */}
      <text
        x="40"
        y="46"
        textAnchor="middle"
        fill="#fbe5c0"
        fontSize="18"
        fontWeight="700"
        fontFamily="Georgia, serif"
        letterSpacing="1"
      >
        S.C
      </text>

      {/* Brillo especular */}
      <ellipse
        cx="29"
        cy="24"
        rx="8"
        ry="3.5"
        transform="rotate(-28 29 24)"
        fill="rgba(255, 255, 255, 0.22)"
      />
    </svg>
  );
}
