import type { Metadata } from "next";
import Link from "next/link";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { EXECUTIVES, LEGACY, type Executive } from "@/lib/family";

export const metadata: Metadata = {
  title: "Family — For the Culture",
  description:
    "The executive team behind For the Culture, and how to join us in building something that lasts.",
};

const LABEL =
  "font-mono text-[0.65rem] tracking-[0.35em] text-red-700 uppercase md:text-xs dark:text-red-500";
const SMALL_LABEL = "font-mono text-[0.6rem] tracking-[0.28em] text-foreground/40 uppercase";
const PRIMARY =
  "rounded-lg bg-foreground px-6 py-3 text-xs tracking-widest text-background uppercase transition-colors hover:bg-foreground/80";
const SECONDARY =
  "rounded-lg border border-foreground/40 px-6 py-3 text-xs tracking-widest text-foreground uppercase transition-colors hover:border-foreground hover:bg-foreground/10";

/** Name, red title, gray area. The lead executive's is set larger. */
function Identity({ person, lead = false }: { person: Executive; lead?: boolean }) {
  return (
    <div>
      <h3 className={`font-bold tracking-tight ${lead ? "text-3xl md:text-5xl" : "text-lg md:text-2xl"}`}>
        {person.name}
      </h3>
      <p
        className={`mt-2 font-mono text-[0.65rem] tracking-[0.12em] text-red-700 uppercase dark:text-red-500 ${lead ? "md:text-xs" : ""}`}
      >
        {person.title}
      </p>
      <p className={`mt-1.5 ${SMALL_LABEL}`}>{person.area}</p>
    </div>
  );
}

/** The people: the executive team, then how to join them. */
export default function FamilyPage() {
  const [lead, ...team] = EXECUTIVES;
  return (
    <div className="relative">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 bg-background/85" />
      <Navbar />

      <main className="relative z-10 px-5 pt-28 pb-20 md:px-16 md:pt-36 md:pb-28 xl:px-24">
        <div className="mx-auto max-w-6xl">
          <header>
            <p className={LABEL}>The family</p>
            <h1 className="mt-3 max-w-4xl text-[clamp(1.9rem,4.4vw,3.25rem)] leading-[1.06] font-bold tracking-tight text-balance">
              <span>The people behind the culture.</span>{" "}
              <span className="text-foreground/50">
                Profiles in review.
              </span>
            </h1>
          </header>

          <section
            aria-labelledby="executive-heading"
            className="mt-14 border-t border-foreground/15 pt-6 md:mt-20"
          >
            <h2 id="executive-heading" className="text-2xl font-bold tracking-tight md:text-4xl">
              Executive Team
            </h2>

            <div className="mt-8 grid gap-6 rounded-lg border border-foreground/15 p-5 md:mt-10 md:grid-cols-2 md:gap-14 md:p-8">
              <Identity person={lead} lead />
              <div>
                <p className={SMALL_LABEL}>Responsibilities</p>
                <p className="mt-2 text-[clamp(1.1rem,2vw,1.5rem)] leading-[1.35] font-medium text-balance">
                  {lead.responsibilities}
                </p>
                <p className="mt-4 text-xs leading-relaxed text-foreground/65 md:text-sm">
                  Reports directly to {lead.reportsTo}.
                </p>
              </div>
            </div>

            <ul className="mt-5 grid gap-5 md:grid-cols-2">
              {team.map((person) => (
                <li
                  key={person.slug}
                  className="flex flex-col rounded-lg border border-foreground/15 p-5 transition-colors hover:border-foreground/40 md:p-6"
                >
                  <Identity person={person} />
                  <p className={`mt-5 ${SMALL_LABEL}`}>Responsibilities</p>
                  <p className="mt-2 text-xs leading-relaxed font-light text-foreground/65 md:text-sm">
                    {person.responsibilities}
                  </p>
                  <p className="mt-auto pt-4 text-xs leading-relaxed text-foreground/65 md:text-sm">
                    Reports directly to {person.reportsTo}.
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section
            id="join"
            aria-labelledby="join-heading"
            className="mt-20 scroll-mt-28 border-t border-foreground/15 pt-6 md:mt-28"
          >
            <p className={LABEL}>Join us</p>
            <h2
              id="join-heading"
              className="mt-3 max-w-4xl text-[clamp(1.6rem,3.6vw,3.25rem)] leading-[1.08] font-bold tracking-tight text-balance"
            >
              <span>Build something that outlasts us.</span>{" "}
              <span className="text-foreground/50">There is a seat at the table.</span>
            </h2>

            <ul className="mt-8 grid gap-6 border-t border-foreground/15 pt-7 sm:grid-cols-3 sm:gap-8 md:gap-10">
              {LEGACY.map(({ title, body }) => (
                <li key={title}>
                  <p className="text-xs tracking-widest text-foreground uppercase md:text-sm">
                    {title}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed font-light text-foreground/60 md:text-sm">
                    {body}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/contact?topic=careers" className={PRIMARY}>
                Send us your work
              </Link>
              <Link href="/overview" className={SECONDARY}>
                See what we do
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
