import fs from "node:fs";
import path from "node:path";
import { isPlaceholder, type Owner } from "@/config/site";
import { fill, getDict, type Lang } from "@/i18n";

/** Runs at build time: uses public/team/<firstName>.jpg if it exists, otherwise initials. */
function photoFor(owner: Owner) {
  if (isPlaceholder(owner.firstName)) return null;
  const file = `${owner.firstName.toLowerCase()}.jpg`;
  return fs.existsSync(path.join(process.cwd(), "public", "team", file)) ? `/team/${file}` : null;
}

function initials(name: string) {
  const clean = name.replace(/[[\]]/g, "").trim();
  const m = clean.match(/^NAME (\d)$/i);
  if (m) return `N${m[1]}`;
  return clean
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

export function OwnerCard({ owner, lang }: { owner: Owner; lang: Lang }) {
  const a = getDict(lang).about;
  const photo = photoFor(owner);
  return (
    <li className="flex flex-col items-center rounded-2xl border border-line bg-white p-6 text-center md:p-8">
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element -- static export, small square photo
        <img src={photo} alt={fill(a.photoAlt, { name: owner.name })} width={128} height={128} className="h-32 w-32 rounded-full object-cover" />
      ) : (
        <span className="grid h-32 w-32 place-items-center rounded-full bg-maroon font-serif text-4xl font-bold text-gold" aria-hidden>
          {initials(owner.name)}
        </span>
      )}
      <h3 className="mt-5 font-serif text-2xl font-bold">{owner.name}</h3>
      <p className="mt-1 font-semibold text-gold-text">{owner.role[lang]}</p>
      <p className="mt-2 text-muted">{owner.bio[lang]}</p>
      {owner.profile && (
        <a href={owner.profile} target="_blank" rel="noopener" className="mt-4 font-semibold text-maroon underline-offset-2 hover:underline">
          {a.profile}
        </a>
      )}
    </li>
  );
}
