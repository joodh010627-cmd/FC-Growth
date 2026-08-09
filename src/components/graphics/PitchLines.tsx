type Props = { className?: string; opacity?: number };

/**
 * Half-pitch markings seen from above, used as a faint texture behind dark bands.
 * Purely decorative — never carries meaning.
 */
export function PitchLines({ className = '', opacity = 0.16 }: Props) {
  return (
    <svg
      viewBox="0 0 800 520"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      style={{ opacity }}
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1.4">
        <rect x="40" y="30" width="720" height="460" rx="2" />
        <path d="M40 260h720" />
        <circle cx="400" cy="260" r="86" />
        <circle cx="400" cy="260" r="3.5" fill="currentColor" />
        <rect x="40" y="140" width="120" height="240" />
        <rect x="40" y="196" width="48" height="128" />
        <rect x="640" y="140" width="120" height="240" />
        <rect x="712" y="196" width="48" height="128" />
        <path d="M40 30a26 26 0 0 0 26 26" />
        <path d="M40 490a26 26 0 0 1 26-26" />
        <path d="M760 30a26 26 0 0 1-26 26" />
        <path d="M760 490a26 26 0 0 0-26-26" />
      </g>
    </svg>
  );
}
