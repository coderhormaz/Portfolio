"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import ProjectLinks from "./ProjectLinks";
import ProjectStack from "./ProjectStack";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, ArrowRight, Medal, Search } from "lucide-react";
import {
  homeBuilds, personalProjects, hackathons, matchesProject, projectAnchor, type Build,
} from "@/data/portfolio";
import { Reveal, SectionHead, useMotionPreference } from "./ui";
import CaseStudy from "./CaseStudy";

function BuildCard({ p, onOpen, archive }: { p: Build; onOpen: () => void; archive: boolean }) {
  const reduce = useMotionPreference();
  return (
    <motion.article
      id={projectAnchor(p)}
      layout={!reduce}
      initial={false}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: reduce ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="ringline group relative flex min-w-0 scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#18181d] transition-colors hover:bg-[#1d1d22] target:border-accent-soft"
      data-hover
    >
      <Image src={p.image} width={1200} height={630} alt={`${p.title} project cover`}
        sizes="(min-width: 1344px) 330px, (min-width: 1060px) 32vw, (min-width: 680px) 48vw, 94vw"
        className="aspect-[1200/630] h-auto w-full border-b border-white/10 object-cover" />
      <div className="@container flex flex-1 flex-col px-5 pt-5">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] uppercase tracking-wider text-[#ff9767]">
          {p.subtitle}
          {p.award === "bounty" && <span className="inline-flex items-center gap-1"><Medal size={13} aria-hidden="true" /> ENS pool prize</span>}
        </p>
        <h3 className="font-display mt-2 text-[1.4rem] font-bold leading-tight tracking-tight">{p.title}</h3>
        {archive && <p className="mt-2 text-xs leading-relaxed text-bone/65">{p.year} · {p.role}</p>}
        <p className="mt-2 flex-1 text-sm leading-relaxed text-bone/75">{p.description}</p>
        <ProjectStack tags={p.tags} />
        {archive && p.alternateRepo && (
          <a href={p.alternateRepo} className="relative z-20 mb-3 w-fit text-sm underline underline-offset-4 hover:text-accent-soft">Also on GitHub · chain-agent</a>
        )}
        <div className={`flex flex-wrap items-center border-t border-white/15 py-2 text-[13px] font-semibold ${
          p.caseStudy && p.link && p.repo
            ? "justify-between gap-x-2 @max-[21rem]:[&_svg]:hidden @max-[16rem]:text-xs"
            : "gap-x-4 @max-[16rem]:gap-x-2 @max-[16rem]:[&_svg]:hidden"
        }`}>
          <button
            type="button"
            aria-label={`Open project details for ${p.title}`}
            aria-haspopup="dialog"
            onClick={(event) => {
              event.currentTarget.focus({ preventScroll: true });
              onOpen();
            }}
            className="inline-flex min-h-11 items-center gap-1 hover:text-accent-soft after:absolute after:inset-0 after:z-10"
          >
            Details <ArrowRight aria-hidden="true" className="size-4 text-accent-soft" />
          </button>
          <ProjectLinks project={p} />
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects({ archive = false }: { archive?: boolean }) {
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<number | null>(null);
  const builds = archive ? personalProjects : homeBuilds;
  const filters = ["All", ...new Set(builds.map((p) => p.category))];
  const filtered = builds.filter((p) =>
    (active === "All" || p.category === active) && (!query.trim() || matchesProject(p, query.trim())),
  );

  return (
    <section id="builds" aria-label="Personal and hackathon projects"
      className={archive ? "pb-14" : "relative overflow-x-clip border-y border-white/10 bg-[#0d0d10] py-16 sm:py-24 lg:py-32"}>
      <div className="mx-auto w-full max-w-[1440px] min-w-0 px-5 sm:px-6 lg:px-8">
        {archive ? (
          <>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Apps, tools and prototypes</h2>
            <label className="mt-6 flex max-w-xl items-center gap-3 rounded-xl border border-white/20 bg-white/5 px-4 focus-within:border-accent-soft">
              <Search size={20} aria-hidden="true" className="shrink-0 text-accent-soft" />
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)}
                className="min-h-13 w-full bg-transparent outline-none placeholder:text-white/55"
                aria-label="Search builds" placeholder="Search by project or technology" />
            </label>
          </>
        ) : (
          <>
            <SectionHead
              index="05"
              eyebrow="Hackathons and personal projects"
              lines={[
                <>AI, mobile and</>,
                <><span className="font-serif-accent font-normal text-[#ff4d00]">Web3 projects.</span></>,
              ]}
            />

            <Reveal>
              <div role="marquee" aria-label="Hackathon record, auto-scrolling" className="mask-fade-x mt-8 overflow-hidden pb-2 sm:mt-10">
                <div className="flex w-max animate-marquee gap-2 pr-2 motion-reduce:animate-none hover:[animation-play-state:paused]">
                  {[...hackathons, ...hackathons].map((h, i) => {
                    const styles =
                      h.kind === "first"
                        ? "border-[#d9ff3d]/50 bg-[#d9ff3d]/10 text-[#d9ff3d] font-bold"
                        : h.kind === "bounty"
                          ? "border-[#ff4d00]/50 bg-[#ff4d00]/10 text-[#ff8a4d] font-bold"
                          : h.kind === "selected"
                            ? "border-[#6c5bff]/50 bg-[#6c5bff]/10 text-[#b3a8ff] font-semibold"
                            : "border-white/10 text-white/55";
                    return (
                      <span
                        key={`${h.name}-${i}`}
                        aria-hidden={i >= hackathons.length}
                        className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2.5 text-xs sm:text-sm ${styles}`}
                      >
                        {h.kind !== "participant" && <Trophy className="h-3.5 w-3.5 shrink-0" />}
                        {h.name} · {h.result}
                      </span>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </>
        )}
        <div className="mt-6 flex flex-col min-[560px]:flex-row min-[560px]:flex-wrap min-[560px]:items-center min-[560px]:justify-between gap-3 sm:mt-8 sm:gap-4">
          <div className={`max-w-full gap-1.5 rounded-[1.6rem] border border-white/10 bg-white/[0.03] p-1.5 sm:gap-2 ${
            archive ? "grid grid-cols-3 min-[740px]:flex" : "flex flex-wrap"
          }`}>
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                aria-pressed={active === f}
                className={`shrink-0 rounded-full px-4 py-2.5 text-[13px] font-semibold transition-colors duration-300 sm:px-5 sm:text-sm ${
                  active === f ? "bg-[#ece8de] text-black" : "text-white/55 hover:text-white"
                }`}
              >
                <span>{f}</span>
              </button>
            ))}
          </div>
          <span aria-live="polite" className="shrink-0 font-mono text-xs uppercase tracking-widest text-white/60">
            {filtered.length} of {personalProjects.length} builds
          </span>
        </div>

        <motion.div
          layout
          className="mt-6 grid min-w-0 gap-5 sm:mt-8 min-[680px]:grid-cols-2 min-[680px]:auto-rows-fr min-[1060px]:grid-cols-3 min-[1344px]:grid-cols-4"
        >
          <AnimatePresence initial={false} mode="popLayout">
            {filtered.map((p, i) => (
              <BuildCard
                key={p.title}
                p={p}
                archive={archive}
                onOpen={() => setSelected(i)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
        {!filtered.length && (
          <div className="py-8 text-bone/80">
            No matching builds.{" "}
            <button type="button" className="underline underline-offset-4" onClick={() => { setActive("All"); setQuery(""); }}>Clear filters</button>
          </div>
        )}
        {!archive && (
          <div className="mt-10 flex justify-center">
            <Link href="/projects" className="inline-flex min-h-13 items-center gap-4 rounded-full bg-bone px-6 font-semibold text-ink hover:bg-accent-soft">
              View more projects <span className="font-mono text-xs">({personalProjects.length})</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>

      {selected !== null && (
        <CaseStudy
          projects={filtered}
          index={selected}
          onClose={() => setSelected(null)}
          onNavigate={setSelected}
        />
      )}
    </section>
  );
}
