import type { Art } from "@/config/demoShop";

/** Simple drawn product pictures for the demo shop (no photos). 160×100. */
const bg: Record<Art, string> = {
  katli: "#efe4d0",
  ladoo: "#f8dcc0",
  barfi: "#f0dcc2",
  penda: "#f7e6bd",
  jalebi: "#fbdcc0",
  khaman: "#f7eec7",
  gathiya: "#f5e6c5",
  fafda: "#f6e9c9",
  samosa: "#f5dcc0",
  chavanu: "#f3e1c4",
  box: "#f1d6d2",
  dryfruit: "#ecdcc8",
};

function Shape({ art }: { art: Art }) {
  switch (art) {
    case "katli":
      return (
        <>
          {[[60, 58], [100, 58], [80, 42]].map(([x, y], i) => (
            <path key={i} d={`M${x} ${y - 16}l26 16-26 16-26-16Z`} fill="#f1ece4" stroke="#b5a68f" strokeWidth="1.5" />
          ))}
        </>
      );
    case "ladoo":
      return (
        <>
          {[[58, 62], [102, 62], [80, 44]].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="18" fill="#f39a2e" stroke="#c76d12" strokeWidth="1.5" />
              <circle cx={x - 6} cy={y - 6} r="2" fill="#ffd08a" />
              <circle cx={x + 5} cy={y + 3} r="2" fill="#ffd08a" />
            </g>
          ))}
        </>
      );
    case "barfi":
      return (
        <>
          {[[52, 46], [86, 46], [69, 64]].map(([x, y], i) => (
            <g key={i}>
              <rect x={x - 2} y={y - 12} width="34" height="24" rx="3" fill="#b8742f" stroke="#8a5220" strokeWidth="1.5" />
              <path d={`M${x + 4} ${y - 4}h22`} stroke="#d69a55" strokeWidth="2" strokeLinecap="round" />
              <circle cx={x + 15} cy={y + 4} r="2" fill="#7fae4f" />
            </g>
          ))}
        </>
      );
    case "penda":
      return (
        <>
          {[[56, 60], [104, 60], [80, 44]].map(([x, y], i) => (
            <g key={i}>
              <ellipse cx={x} cy={y} rx="20" ry="12" fill="#f2c95b" stroke="#c6982a" strokeWidth="1.5" />
              <circle cx={x} cy={y - 1} r="3" fill="#e46a1c" />
            </g>
          ))}
        </>
      );
    case "jalebi":
      return (
        <>
          {[[60, 52], [100, 56]].map(([x, y], i) => (
            <path
              key={i}
              d={`M${x} ${y}m-3 0a3 3 0 1 1 6 0a9 9 0 1 1-15 0a15 15 0 1 1 27 0a20 20 0 1 1-37 0`}
              fill="none"
              stroke="#ea7a1c"
              strokeWidth="6"
              strokeLinecap="round"
            />
          ))}
        </>
      );
    case "khaman":
      return (
        <>
          {[[48, 46], [82, 46], [116, 46], [65, 68], [99, 68]].map(([x, y], i) => (
            <g key={i}>
              <rect x={x - 15} y={y - 12} width="30" height="24" rx="3" fill="#f5d544" stroke="#c9a51c" strokeWidth="1.5" />
              <path d={`M${x - 8} ${y - 8}q5-5 12-2`} stroke="#3c8d2f" strokeWidth="2" fill="none" strokeLinecap="round" />
            </g>
          ))}
        </>
      );
    case "gathiya":
      return (
        <>
          {[30, 40, 50, 60, 70].map((y, i) => (
            <path key={i} d={`M${34 + i * 3} ${y}q46 ${i % 2 ? 10 : -8} 92 2`} stroke="#d9a23f" strokeWidth="6" fill="none" strokeLinecap="round" />
          ))}
        </>
      );
    case "fafda":
      return (
        <>
          {[38, 54, 70].map((y, i) => (
            <rect key={i} x={30 + i * 4} y={y - 6} width="96" height="12" rx="6" fill="#e9c25c" stroke="#c29a35" strokeWidth="1.5" />
          ))}
          <path d="M120 74c10-8 18-8 22 0" stroke="#3c8d2f" strokeWidth="4" fill="none" strokeLinecap="round" />
        </>
      );
    case "samosa":
      return (
        <>
          {[[60, 70], [104, 70], [82, 50]].map(([x, y], i) => (
            <path key={i} d={`M${x - 22} ${y}L${x} ${y - 30}L${x + 22} ${y}Z`} fill="#d99a45" stroke="#a8661f" strokeWidth="2" strokeLinejoin="round" />
          ))}
        </>
      );
    case "chavanu":
      return (
        <>
          <ellipse cx="80" cy="62" rx="52" ry="20" fill="#e0b15a" />
          {Array.from({ length: 22 }, (_, i) => (
            <circle key={i} cx={38 + ((i * 37) % 84)} cy={50 + ((i * 13) % 22)} r={2 + (i % 3)} fill={["#9b5a1e", "#f3d27a", "#6e8f2f", "#c2701d"][i % 4]} />
          ))}
        </>
      );
    case "box":
      return (
        <>
          <rect x="44" y="36" width="72" height="46" rx="4" fill="#7a1c2c" />
          <rect x="40" y="28" width="80" height="14" rx="3" fill="#8f2638" />
          <rect x="75" y="28" width="10" height="54" fill="#d9b25a" />
          <path d="M80 28c-12-14-26-6-14 0M80 28c12-14 26-6 14 0" stroke="#d9b25a" strokeWidth="4" fill="none" strokeLinecap="round" />
        </>
      );
    case "dryfruit":
      return (
        <>
          <rect x="34" y="34" width="92" height="50" rx="8" fill="#5b3a1e" />
          <rect x="40" y="40" width="40" height="38" rx="4" fill="#7a5230" />
          <rect x="82" y="40" width="38" height="38" rx="4" fill="#7a5230" />
          {[[50, 52], [62, 60], [54, 68], [68, 48]].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx="6" ry="4" fill="#f0dcb6" />
          ))}
          {[[92, 52], [104, 58], [96, 68], [110, 48]].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx="5" ry="3.5" fill="#c8874a" />
          ))}
        </>
      );
  }
}

export function ProductArt({ art }: { art: Art }) {
  return (
    <svg viewBox="0 0 160 100" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="160" height="100" fill={bg[art]} />
      <ellipse cx="80" cy="84" rx="62" ry="10" fill="#fff" opacity="0.6" />
      <Shape art={art} />
    </svg>
  );
}
