type Props = { className?: string };

const CX = 120;
const CY = 120;
const R = 100;

/** Regular pentagon as an SVG points string. `rot` is degrees, 0 = vertex pointing up. */
function pentagon(cx: number, cy: number, r: number, rot: number) {
  return Array.from({ length: 5 }, (_, k) => {
    const a = ((rot + k * 72) * Math.PI) / 180;
    return `${(cx + r * Math.sin(a)).toFixed(1)},${(cy - r * Math.cos(a)).toFixed(1)}`;
  }).join(' ');
}

/** Direction angles of the five panels surrounding the centre pentagon. */
const SPOKES = [36, 108, 180, 252, 324];

function polar(angle: number, dist: number) {
  const a = (angle * Math.PI) / 180;
  return { x: CX + dist * Math.sin(a), y: CY - dist * Math.cos(a) };
}

/**
 * Truncated-icosahedron football, front view: one centre pentagon, five around it,
 * and five rim slivers clipped by the ball edge. Used as the sponsor spot's product shot.
 */
export function BallMark({ className = 'h-40 w-40' }: Props) {
  return (
    <svg viewBox="0 0 240 240" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="ballBody" cx="0.34" cy="0.28" r="0.85">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.55" stopColor="#E7E4DA" />
          <stop offset="1" stopColor="#8F8B80" />
        </radialGradient>
        <radialGradient id="ballGloss" cx="0.3" cy="0.22" r="0.4">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <clipPath id="ballClip">
          <circle cx={CX} cy={CY} r={R} />
        </clipPath>
      </defs>

      <ellipse cx={CX} cy="228" rx="86" ry="8" fill="#000" opacity="0.3" />

      <circle cx={CX} cy={CY} r={R} fill="url(#ballBody)" />

      <g clipPath="url(#ballClip)">
        {/* seams: centre pentagon out to each neighbour */}
        <g stroke="#1A1E1B" strokeWidth="2.4" opacity="0.22">
          {SPOKES.map((a) => {
            const inner = polar(a, 34);
            const outer = polar(a, 104);
            return <line key={a} x1={inner.x} y1={inner.y} x2={outer.x} y2={outer.y} />;
          })}
        </g>

        {/* rim slivers */}
        {SPOKES.map((a) => {
          const p = polar(a + 36, 128);
          return (
            <polygon key={`rim-${a}`} points={pentagon(p.x, p.y, 30, a + 36)} fill="#171B18" />
          );
        })}

        {/* the five surrounding pentagons */}
        {SPOKES.map((a) => {
          const p = polar(a, 68);
          return (
            <polygon key={`out-${a}`} points={pentagon(p.x, p.y, 25, a + 180)} fill="#171B18" />
          );
        })}

        {/* centre pentagon */}
        <polygon points={pentagon(CX, CY, 30, 0)} fill="#0E1310" />

        {/* contact shading along the lower-right */}
        <circle cx={CX} cy={CY} r={R} fill="url(#ballGloss)" />
        <path
          d={`M${CX - R} ${CY} a${R} ${R} 0 1 0 ${R * 2} 0 a${R} ${R} 0 1 0 ${-R * 2} 0`}
          fill="#0E1310"
          opacity="0.14"
          style={{ clipPath: 'inset(45% 0 0 40%)' }}
        />
      </g>

      <circle cx={CX} cy={CY} r={R} stroke="#0E1310" strokeWidth="1.5" opacity="0.25" />
    </svg>
  );
}
