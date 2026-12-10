/* A small isometric floor plan of the clinic, in teal line work. Decorative. */

const A = 26;
const B = 15;
const H = 34;
const OX = 262;
const OY = 24;
const P = (x: number, y: number, z = 0) => `${(OX + (x - y) * A).toFixed(1)},${(OY + (x + y) * B - z * H).toFixed(1)}`;
const pts = (...p: [number, number, number?][]) => p.map(([x, y, z]) => P(x, y, z ?? 0)).join(" ");

function Box({ x, y, w, d, h, top = "#DCEFEA" }: { x: number; y: number; w: number; d: number; h: number; top?: string }) {
  return (
    <g strokeLinejoin="round">
      <polygon points={pts([x, y + d, 0], [x + w, y + d, 0], [x + w, y + d, h], [x, y + d, h])} fill="#fff" />
      <polygon points={pts([x + w, y, 0], [x + w, y + d, 0], [x + w, y + d, h], [x + w, y, h])} fill="#EEF6F4" />
      <polygon points={pts([x, y, h], [x + w, y, h], [x + w, y + d, h], [x, y + d, h])} fill={top} />
    </g>
  );
}

export function ClinicPlan() {
  const wallH = 1.5;
  return (
    <svg viewBox="-10 -95 560 410" className="h-auto w-full" role="img" aria-label="Isometric floor plan of a small clinic with a waiting area and an exam room" fill="none" stroke="#1E6B66" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      {/* floor */}
      <polygon points={pts([0, 0], [10, 0], [10, 7], [0, 7])} fill="#fff" />
      {/* floor tiles */}
      <g stroke="#1E6B66" strokeOpacity="0.18" strokeWidth="1">
        {Array.from({ length: 9 }, (_, i) => (
          <polyline key={`a${i}`} points={pts([i + 1, 0], [i + 1, 7])} />
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <polyline key={`b${i}`} points={pts([0, i + 1], [10, i + 1])} />
        ))}
      </g>
      {/* back walls */}
      <polygon points={pts([0, 0, 0], [10, 0, 0], [10, 0, wallH], [0, 0, wallH])} fill="#EEF6F4" />
      <polygon points={pts([0, 0, 0], [0, 7, 0], [0, 7, wallH], [0, 0, wallH])} fill="#F6FAF9" />
      {/* partition between waiting area and exam room, with a door gap */}
      <polygon points={pts([5.6, 0, 0], [5.6, 2.2, 0], [5.6, 2.2, wallH], [5.6, 0, wallH])} fill="#fff" />
      <polygon points={pts([5.6, 3.6, 0], [5.6, 7, 0], [5.6, 7, wallH], [5.6, 3.6, wallH])} fill="#fff" />
      <polyline points={pts([5.6, 2.2, wallH], [5.6, 3.6, wallH])} strokeDasharray="2 4" strokeOpacity="0.6" />

      {/* waiting area */}
      <Box x={0.5} y={5.2} w={3.6} d={1.1} h={0.45} />
      <Box x={0.5} y={0.5} w={1.2} d={1.2} h={0.9} top="#fff" />
      <Box x={3.2} y={0.5} w={1.6} d={0.7} h={0.45} top="#fff" />
      {/* exam room */}
      <Box x={7.6} y={0.6} w={1.7} d={3.0} h={0.55} />
      <Box x={6.4} y={5.6} w={2.0} d={1.0} h={0.8} top="#fff" />
      <Box x={9.1} y={5.0} w={0.7} d={1.5} h={1.2} top="#fff" />

      {/* the walk to the exam table */}
      <polyline points={pts([2.6, 3.0], [5.6, 3.0], [6.8, 3.0], [6.8, 2.0], [7.4, 2.0])} stroke="#CC4436" strokeWidth="1.4" strokeDasharray="1 5" />
      <ellipse cx={OX + (2.6 - 3.0) * A} cy={OY + (2.6 + 3.0) * B} rx="5" ry="3" fill="#1E6B66" stroke="none" />
      <circle cx={OX + (7.4 - 2.0) * A} cy={OY + (7.4 + 2.0) * B} r="3.5" fill="#fff" stroke="#CC4436" />
    </svg>
  );
}
