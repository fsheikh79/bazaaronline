import { site } from "@/config/site";

/**
 * A drawn picture of the sample shop website (HTML and CSS, no photos), shown inside the
 * browser and phone frames on the home page. Decorative: the real demo is at /demo/.
 */
const steps = ["Choose items & weight", "Pick a pickup time", "Call or WhatsApp your order", "Collect & pay at the counter"];

/** Sweets drawn as simple shapes, standing in for a photo behind the shop's hero text. */
function SweetsPattern({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <radialGradient id={`glow-${id}`} cx="78%" cy="55%" r="65%">
          <stop offset="0" stopColor="#a8553a" />
          <stop offset="0.55" stopColor="#5a1d22" />
          <stop offset="1" stopColor="#2c0d12" />
        </radialGradient>
        <linearGradient id={`fade-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#2c0d12" stopOpacity="0.9" />
          <stop offset="0.6" stopColor="#2c0d12" stopOpacity="0.2" />
          <stop offset="1" stopColor="#2c0d12" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill={`url(#glow-${id})`} />
      <g opacity="0.35">
        {[
          [300, 60], [340, 95], [270, 110], [320, 150], [365, 140], [250, 165], [360, 40],
        ].map(([x, y], i) => (
          <path key={i} d={`M${x} ${y - 14}l20 14-20 14-20-14Z`} fill="#e9e2d6" stroke="#cdbfa8" strokeWidth="1.5" />
        ))}
        {[
          [215, 60, 13], [380, 190, 15], [290, 205, 12],
        ].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill="#e8a33c" stroke="#b9711f" strokeWidth="2" />
        ))}
      </g>
      <rect width="400" height="220" fill={`url(#fade-${id})`} />
    </svg>
  );
}

export function ShopMock({ phone = false }: { phone?: boolean }) {
  const shop = site.demoShop;
  return (
    <div className="flex h-full flex-col overflow-hidden bg-[#2c0d12] text-white" style={{ fontSize: phone ? "3.6cqw" : "1.7cqw" }}>
      <div className="flex justify-between gap-2 bg-maroon px-[1.2em] py-[0.6em] text-[0.85em] text-white/90">
        <span>Closed now · opens 8:00 AM (orders for tomorrow welcome)</span>
        {!phone && <span>Sample area, Bhavnagar · Order ahead</span>}
      </div>
      <div className="flex items-center justify-between bg-cream px-[1.2em] py-[0.9em] text-ink">
        <div className="flex items-center gap-[0.7em]">
          <span className="grid h-[2.6em] w-[2.6em] place-items-center rounded-full bg-gold font-bold text-maroon-dark">R</span>
          <span>
            <span className="block text-[1.35em] leading-tight font-semibold text-maroon">{shop.name}</span>
            {!phone && <span lang="gu" className="font-gu block text-[0.9em] text-muted">{shop.nameGu}</span>}
          </span>
        </div>
        <span className="rounded-full bg-wa px-[1em] py-[0.5em] font-semibold text-white">{phone ? "Call" : "Call to order"}</span>
      </div>
      <div className="relative flex-1 px-[2.2em] pt-[2.6em] pb-[1.5em]">
        <SweetsPattern id={phone ? "p" : "d"} />
        <div className="relative">
          <p className="max-w-[16em] text-[2.9em] leading-[1.05] font-bold tracking-tight" style={phone ? { fontSize: "2.4em" } : undefined}>
            Order ahead. <span className="text-gold">Pick up fresh &amp; ready.</span>
          </p>
          <p className="mt-[1.2em] max-w-[30em] text-[1.05em] text-white/80">
            Choose your farsan and mithai, tell us your pickup time on a call or WhatsApp, and we&apos;ll have it packed when you arrive.
          </p>
          <ol className={`mt-[1.6em] grid gap-[0.7em] ${phone ? "grid-cols-2" : "grid-cols-4"}`}>
            {steps.map((s, i) => (
              <li key={s} className="rounded-[0.6em] border border-white/15 bg-white/10 p-[0.8em] text-[0.95em] leading-snug">
                <span className="mb-[0.5em] grid h-[1.6em] w-[1.6em] place-items-center rounded-full bg-gold text-[0.9em] font-bold text-maroon-dark">
                  {i + 1}
                </span>
                {s}
              </li>
            ))}
          </ol>
          <p className="mt-[1.4em] text-[0.8em] text-white/60">Sample shop website · shop name, prices and phone number are demo content</p>
        </div>
      </div>
      {phone && (
        <div className="flex gap-[0.6em] bg-cream px-[1em] py-[0.9em] text-[0.95em] text-ink">
          {["All", "Farsan", "Sweets", "Gift box"].map((c, i) => (
            <span key={c} className={`rounded-full border px-[0.9em] py-[0.3em] ${i === 0 ? "border-maroon bg-maroon text-white" : "border-line"}`}>
              {c}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
