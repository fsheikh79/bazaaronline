/** Simple drawn pictures for each kind of shop (no photos). 280×110. */
export type ShopKind = "sweets" | "farsan" | "snacks" | "gifts" | "jalebi";

const bg: Record<ShopKind, [string, string]> = {
  sweets: ["#f3e3c4", "#d9b47a"],
  farsan: ["#f7efcf", "#e2c766"],
  snacks: ["#f6dcc0", "#d89257"],
  gifts: ["#f1d3cf", "#b5545f"],
  jalebi: ["#f9d8b5", "#e8853a"],
};

function Art({ kind }: { kind: ShopKind }) {
  switch (kind) {
    case "sweets":
      return (
        <g>
          <ellipse cx="140" cy="88" rx="95" ry="16" fill="#fff" opacity="0.7" />
          {[[95, 70], [140, 70], [185, 70], [117, 52], [162, 52], [140, 34]].map(([x, y], i) => (
            <g key={i}>
              <path d={`M${x} ${y - 14}l24 14-24 14-24-14Z`} fill="#efe9df" stroke="#b9ab95" strokeWidth="1.5" />
              <path d={`M${x} ${y - 14}l24 14-24 14`} fill="none" stroke="#fff" strokeWidth="1.5" opacity="0.8" />
            </g>
          ))}
          <ellipse cx="236" cy="40" rx="9" ry="6" fill="#e8d1a8" stroke="#b9925a" />
          <ellipse cx="44" cy="56" rx="9" ry="6" fill="#e8d1a8" stroke="#b9925a" />
        </g>
      );
    case "farsan":
      return (
        <g>
          <ellipse cx="140" cy="90" rx="100" ry="15" fill="#fff" opacity="0.75" />
          {[[90, 60], [140, 54], [190, 60], [115, 74], [165, 74]].map(([x, y], i) => (
            <g key={i}>
              <rect x={x - 22} y={y - 18} width="44" height="34" rx="4" fill="#f4d24a" stroke="#c9a21f" strokeWidth="1.5" />
              <rect x={x - 22} y={y - 18} width="44" height="8" rx="3" fill="#f8e07a" />
              <path d={`M${x - 12} ${y - 16}q6 -6 14 -2`} stroke="#3c8d2f" strokeWidth="2" fill="none" strokeLinecap="round" />
            </g>
          ))}
          <path d="M215 40c20-10 35-6 40 4" stroke="#2f7a2a" strokeWidth="5" fill="none" strokeLinecap="round" />
        </g>
      );
    case "snacks":
      return (
        <g>
          <ellipse cx="140" cy="92" rx="100" ry="14" fill="#fff" opacity="0.7" />
          {[[95, 78, -8], [150, 80, 6], [200, 76, -4], [125, 56, 4], [178, 54, -6]].map(([x, y, r], i) => (
            <g key={i} transform={`rotate(${r} ${x} ${y})`}>
              <path d={`M${x - 26} ${y}L${x} ${y - 34}L${x + 26} ${y}Z`} fill="#d99a45" stroke="#a8661f" strokeWidth="2" strokeLinejoin="round" />
              <path d={`M${x - 14} ${y - 6}l8-10M${x + 4} ${y - 8}l8-10`} stroke="#f2c27a" strokeWidth="2" strokeLinecap="round" />
            </g>
          ))}
          <circle cx="48" cy="60" r="7" fill="#c0392b" />
          <circle cx="238" cy="46" r="6" fill="#c0392b" />
        </g>
      );
    case "gifts":
      return (
        <g>
          <rect x="70" y="38" width="80" height="58" rx="4" fill="#7a1c2c" />
          <rect x="64" y="30" width="92" height="16" rx="3" fill="#8f2638" />
          <rect x="104" y="30" width="12" height="66" fill="#d9b25a" />
          <path d="M110 30c-14-16-30-8-18 0M110 30c14-16 30-8 18 0" stroke="#d9b25a" strokeWidth="5" fill="none" strokeLinecap="round" />
          <rect x="166" y="52" width="60" height="44" rx="4" fill="#d9b25a" />
          <rect x="162" y="46" width="68" height="12" rx="3" fill="#e6c477" />
          <rect x="191" y="46" width="10" height="50" fill="#7a1c2c" />
          <circle cx="44" cy="80" r="10" fill="#f0a830" />
          <circle cx="248" cy="38" r="8" fill="#f0a830" />
        </g>
      );
    case "jalebi":
      return (
        <g>
          <ellipse cx="140" cy="90" rx="100" ry="15" fill="#fff" opacity="0.7" />
          {[[100, 62], [150, 56], [195, 66], [128, 78], [172, 82]].map(([x, y], i) => (
            <path
              key={i}
              d={`M${x} ${y}m-3 0a3 3 0 1 1 6 0a8 8 0 1 1-14 0a13 13 0 1 1 24 0a18 18 0 1 1-34 0`}
              fill="none"
              stroke="#e8761e"
              strokeWidth="6"
              strokeLinecap="round"
            />
          ))}
          <circle cx="150" cy="56" r="4" fill="#c0392b" />
          <circle cx="56" cy="44" r="5" fill="#f5c542" />
        </g>
      );
  }
}

export function ShopArt({ kind }: { kind: ShopKind }) {
  const [a, b] = bg[kind];
  return (
    <svg viewBox="0 0 280 110" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id={`bg-${kind}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="280" height="110" fill={`url(#bg-${kind})`} />
      <Art kind={kind} />
    </svg>
  );
}
