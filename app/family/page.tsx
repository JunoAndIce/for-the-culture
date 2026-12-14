import type { Metadata } from "next";
import Link from "next/link";

import Footer from "@/components/Footer";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import Navbar from "@/components/Navbar";
import { LEADERSHIP, LEGACY } from "@/lib/family";

export const metadata: Metadata = {
  title: "Family — For the Culture",
  description:
    "The leadership team behind For the Culture, in chain of command, and how to join us in building something that lasts.",
};

const LABEL =
  "font-mono text-[0.65rem] tracking-[0.35em] text-red-700 uppercase md:text-xs dark:text-red-500";
const SMALL_LABEL = "font-mono text-[0.6rem] tracking-[0.28em] text-foreground/40 uppercase";
const PRIMARY =
  "rounded-lg bg-foreground px-6 py-3 text-xs tracking-widest text-background uppercase transition-colors hover:bg-foreground/80";
const SECONDARY =
  "rounded-lg border border-foreground/40 px-6 py-3 text-xs tracking-widest text-foreground uppercase transition-colors hover:border-foreground hover:bg-foreground/10";

/** The people: the leadership team as a chain of command, top first. */
export default function FamilyPage() {
  const [top, ...chain] = LEADERSHIP;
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
                Two founders, a board chairman and the directors who carry the
                work, each answering to the one above.
              </span>
            </h1>
          </header>

          <section
            aria-labelledby="top-name"
            className="mt-14 grid gap-8 border-t border-foreground/15 pt-6 md:mt-20 md:grid-cols-[minmax(0,1fr)_1.3fr] md:gap-14"
          >
            <ImagePlaceholder label={`Portrait: ${top.name}`} ratio="aspect-[4/5]" />
            <div className="flex flex-col justify-center">
              <p className={LABEL}>01 · {top.area}</p>
              <h2 id="top-name" className="mt-2 text-3xl font-bold tracking-tight md:text-5xl">
                {top.name}
              </h2>
              <p className="mt-2 font-mono text-[0.65rem] tracking-[0.16em] text-foreground/55 uppercase md:text-xs">
                {top.title}
              </p>
              <p className="mt-6 text-[clamp(1.1rem,2vw,1.5rem)] leading-[1.35] font-medium text-balance">
                {top.bio}
              </p>
            </div>
          </section>

          <section aria-labelledby="chain-heading" className="mt-16 md:mt-24">
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
              <div>
                <p className={LABEL}>Leadership team</p>
                <h2 id="chain-heading" className="mt-2 text-2xl font-bold tracking-tight md:text-4xl">
                  The chain of command.
                </h2>
              </div>
              <p className="max-w-md font-mono text-xs leading-relaxed text-foreground/65">
                Each leader answers to the one above and owns their area: its
                work, its people and its standard.
              </p>
            </div>

            {/* The rail: one line down the left, a numbered node per rank. */}
            <ol className="relative mt-10 ml-4 border-l border-foreground/25 md:ml-6">
              {chain.map((member, i) => {
                const rank = String(i + 2).padStart(2, "0");
                const above = LEADERSHIP[i];
                return (
                  <li key={member.slug} className="relative pb-8 pl-8 last:pb-0 md:pb-10 md:pl-12">
                    <span
                      aria-hidden="true"
                      className="absolute top-3 -left-4 grid size-8 place-items-center rounded-full border border-foreground/30 bg-background font-mono text-[0.6rem] tracking-[0.1em] text-red-700 dark:text-red-500"
                    >
                      {rank}
                    </span>
                    <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 rounded-lg border border-foreground/15 p-4 transition-colors hover:border-foreground/40 sm:grid-cols-[7rem_minmax(0,1fr)] md:gap-6 md:p-5">
                      <ImagePlaceholder label={`Portrait: ${member.name}`} ratio="aspect-[4/5]" compact />
                      <div className="flex flex-col justify-center">
                        <p className={SMALL_LABEL}>
                          <span className="sr-only">Rank {i + 2}: </span>
                          {member.area}
                        </p>
                        <h3 className="mt-1 text-lg font-bold tracking-tight md:text-2xl">{member.name}</h3>
                        <p className="mt-1 font-mono text-[0.65rem] tracking-[0.12em] text-red-700 uppercase dark:text-red-500">
                          {member.title}
                        </p>
                        <p className="mt-3 max-w-2xl text-xs leading-relaxed font-light text-foreground/65 md:text-sm">
                          {member.bio}
                        </p>
                        <p className="mt-3 font-mono text-[0.6rem] tracking-[0.16em] text-foreground/40 uppercase">
                          Reports to {above.name}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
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

            <ol className="mt-8 grid gap-6 border-t border-foreground/15 pt-7 sm:grid-cols-3 sm:gap-8 md:gap-10">
              {LEGACY.map(({ n, title, body }) => (
                <li key={n}>
                  <span className="font-mono text-[0.65rem] tracking-[0.2em] text-red-700 dark:text-red-500">
                    {n}
                  </span>
                  <p className="mt-1 text-xs tracking-widest text-foreground uppercase md:text-sm">
                    {title}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed font-light text-foreground/60 md:text-sm">
                    {body}
                  </p>
                </li>
              ))}
            </ol>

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
