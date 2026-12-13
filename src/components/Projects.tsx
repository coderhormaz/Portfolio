"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import ProjectLinks from "./ProjectLinks";
import ProjectStack from "./ProjectStack";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, ArrowRight, Medal } from "lucide-react";
import { personalProjects, hackathons, posterFor, projectAnchor, type Project } from "@/data/portfolio";
import { Reveal, SectionHead, useMotionPreference } from "./ui";
import ProjectArt from "./ProjectArt";
import CaseStudy from "./CaseStudy";

const filters = ["All", "Web3 / AI", "Apps", "Tools"];

const web3Tags = new Set(["Solidity", "opBNB", "Polygon", "PYUSD", "ENS", "x402", "Avalanche", "IPFS", "ethers.js"]);

function cat(tags: string[]): string {
  // Match full technologies. Supabase, for example, isn't the Base network.
  if (tags.some((tag) => web3Tags.has(tag))) return "Web3 / AI";
  if (tags.includes("React Native") || tags.includes("Spotify API")) return "Apps";
  return "Tools";
}

/**
 * Contain-fit on a dark matte so screenshots are never cropped at the sides
 * and can never overflow the card. `hovered` is driven from the card so the
 * stretched click-target never blocks the video.
 */
function Media({
  image,
  video,
  title,
  index,
  videoRef,
}: {
  image?: string;
  video?: string;
  title: string;
  index: number;
  videoRef: React.RefObject<HTMLVideoElement | null>;
}) {
  if (video) {
    return (
      <video
        ref={videoRef}
        src={video}
        poster={posterFor({ video })}
        muted
        loop
        playsInline
        preload="none"
        aria-label={`${title} demo`}
        className="absolute inset-0 h-full! w-full bg-[#0c0c0f] object-contain"
      />
    );
  }
  if (image) {
    return (
      <Image
        src={image}
        alt={`${title} project preview`}
        fill
        sizes="(min-width: 1344px) 330px, (min-width: 1060px) 32vw, (min-width: 680px) 48vw, 94vw"
        className="bg-[#0c0c0f] object-contain"
      />
    );
  }
  return <ProjectArt index={index} label={title} />;
}

function BuildCard({
  p,
  index,
  onOpen,
}: {
  p: Project;
  index: number;
  onOpen: () => void;
}) {
  const reduce = useMotionPreference();
  const [hovered, setHovered] = useState(false);
  const [mounted, setMounted] = useState(false);
  const cardRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const poster = p.video ? posterFor({ video: p.video }) : undefined;

  /* Mount heavy <video> only near the viewport. Until then a lazy poster
     image stands in, so below-fold cards cost ~0 bytes on initial load. */
  useEffect(() => {
    const el = cardRef.current;
    if (!el || !p.video) return;
    if (typeof IntersectionObserver === "undefined") {
      const t = setTimeout(() => setMounted(true));
      return () => clearTimeout(t);
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setMounted(true);
          io.disconnect();
        }
      },
      { rootMargin: "500px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [p.video]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !p.video) return;
    if (hovered && !reduce) v.play().catch(() => {});
    else {
      v.pause();
      v.currentTime = 0;
    }
  }, [hovered, p.video, reduce, mounted]);

  return (
    <motion.article
      id={projectAnchor(p)}
      layout={!reduce}
      ref={cardRef}
      initial={false}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`ringline group relative flex min-w-0 scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#18181d] transition-colors hover:bg-[#1d1d22] ${p.award ? "border-[#ff4d00]/40" : ""}`}
      data-hover
    >
      <div className="relative aspect-[1.9] overflow-hidden border-b border-white/10 bg-[#0c0c0f]">
        {poster && !mounted ? (
          <Image
            src={poster}
            alt={`${p.title} demo poster`}
            fill
            sizes="(min-width: 1344px) 330px, (min-width: 1060px) 32vw, (min-width: 680px) 48vw, 94vw"
            loading="lazy"
            className="bg-[#0c0c0f] object-contain"
          />
        ) : (
          <Media
            image={p.image}
            video={p.video}
            title={p.title}
            index={index}
            videoRef={videoRef}
          />
        )}
        {p.award === "bounty" && (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#ff4d00] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-black shadow-lg">
            <Medal className="h-3 w-3" /> ENS pool prize
          </span>
        )}
      </div>

      <div className="@container flex flex-1 flex-col px-5 pt-5">
        <p className="font-mono text-[11px] uppercase tracking-wider text-[#ff9767]">{p.subtitle}</p>
        <h3 className="font-display mt-2 text-[1.4rem] font-bold leading-tight tracking-tight">{p.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-bone/75">{p.description}</p>
        <ProjectStack tags={p.tags} />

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

export default function Projects() {
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState<number | null>(null);
  const filtered =
    active === "All" ? personalProjects : personalProjects.filter((p) => cat(p.tags) === active);

  return (
    <section id="builds" className="relative bg-[#0d0d10] py-16 sm:py-24 lg:py-36 border-y border-white/10 overflow-x-clip">
      <div className="mx-auto w-full max-w-[1440px] min-w-0 px-5 sm:px-6 lg:px-8">
        <SectionHead
          index="04"
          eyebrow="Hackathons and personal projects"
          lines={[
            <>Mobile apps and</>,
            <><span className="font-serif-accent font-normal text-[#ff4d00]">Web3 prototypes.</span></>,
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

        <div className="mt-6 flex flex-col min-[560px]:flex-row min-[560px]:flex-wrap min-[560px]:items-center min-[560px]:justify-between gap-3 sm:mt-8 sm:gap-4">
          <div className="scroll-row flex max-w-full gap-1.5 overflow-x-auto rounded-full border border-white/10 bg-white/[0.03] p-1.5 sm:gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                aria-pressed={active === f}
                className={`shrink-0 rounded-full px-4 py-2.5 text-[13px] font-semibold transition-colors duration-300 sm:px-5 sm:text-sm ${
                  active === f ? "bg-[#ece8de] text-black" : "text-white/55 hover:text-white"
                }`}
              >
                <span className="whitespace-nowrap">{f}</span>
              </button>
            ))}
          </div>
          <span className="shrink-0 font-mono text-xs uppercase tracking-widest text-white/60">
            {filtered.length} builds
          </span>
        </div>

        <motion.div
          layout
          className="mt-6 grid min-w-0 auto-rows-fr gap-5 sm:mt-8 min-[680px]:grid-cols-2 min-[1060px]:grid-cols-3 min-[1344px]:grid-cols-4"
        >
          <AnimatePresence initial={false} mode="popLayout">
            {filtered.map((p, i) => (
              <BuildCard
                key={p.title}
                p={p}
                index={personalProjects.indexOf(p)}
                onOpen={() => setSelected(i)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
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
