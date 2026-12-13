"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { clientProjects, projectAnchor } from "@/data/portfolio";
import { SectionHead, useMotionPreference } from "./ui";
import ProjectArt from "./ProjectArt";
import styles from "./Work.module.css";

const total = clientProjects.length;

export default function Work() {
  const targetRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [range, setRange] = useState(0);
  const [active, setActive] = useState(0);
  const reduce = useMotionPreference();
  const { scrollYProgress } = useScroll({ target: targetRef });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 30 });
  // Follow touch scrolling directly. On desktop the original spring eases the artwork into place.
  const [coarse] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches
  );
  const progress = coarse || reduce ? scrollYProgress : smooth;

  useEffect(() => {
    const track = trackRef.current!;
    const viewport = track.parentElement!;
    const measure = () => setRange(Math.max(0, track.scrollWidth - viewport.clientWidth));
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    observer.observe(viewport);
    measure();
    return () => observer.disconnect();
  }, []);

  const x = useTransform(progress, [0, 1], [0, -range]);
  const artX = useTransform(progress, [0, 1], ["2.5%", "-2.5%"]);
  useMotionValueEvent(progress, "change", (v) =>
    setActive(Math.min(total - 1, Math.max(0, Math.round(v * (total - 1)))))
  );

  // A transformed row cannot scroll a focused link into view on its own.
  function revealFocusedCard(event: React.FocusEvent<HTMLDivElement>) {
    const card = event.target.closest<HTMLElement>("article, a[href='#contact']");
    if (!range || !card || !event.target.matches(":focus-visible")) return;
    const area = targetRef.current!;
    const viewport = event.currentTarget.parentElement!;
    const travel = area.offsetHeight - viewport.offsetHeight;
    if (travel <= 0) return;
    const center = card.offsetLeft + (card.offsetWidth - viewport.offsetWidth) / 2;
    const fraction = Math.max(0, Math.min(1, center / range));
    const start = area.getBoundingClientRect().top + window.scrollY;
    smooth.jump(fraction);
    window.scrollTo({ top: start + fraction * travel, behavior: "instant" });
  }

  return (
    <section id="work" className="relative bg-[#0e0e12] text-[#ece8de] overflow-x-clip">
      <div className="mx-auto w-full max-w-[1440px] min-w-0 px-5 sm:px-6 lg:px-8 pt-16 sm:pt-24 lg:pt-32">
        <SectionHead
          index="03"
          eyebrow="Selected work · Client and campus projects"
          ghost="03"
          lines={[
            <>Proof of</>,
            <><span className="font-serif-accent font-normal text-[#ff4d00]">work.</span></>,
          ]}
          description="I build course platforms, booking systems and product catalogues, along with the tools teams use to manage them."
        />
        <div className={`${styles.progress} mt-6 flex items-center gap-3`} aria-hidden="true">
          <span className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#ff4d00]/40 bg-[#ff4d00]/10 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#ff8a4d] shrink-0">
            Keep scrolling <ArrowRight className="h-3.5 w-3.5 animate-pulse" />
          </span>
          <div className="h-px flex-1 bg-white/10 overflow-hidden rounded-full">
            <motion.div style={{ scaleX: progress }} className="h-full w-full origin-left bg-[#ff4d00]" />
          </div>
          <span className="font-mono text-[11px] tracking-[0.2em] text-white/65 tabular-nums shrink-0">
            {String(active + 1).padStart(2, "0")} <span className="text-white/60">/ {String(total).padStart(2, "0")}</span>
          </span>
        </div>
      </div>

      <div ref={targetRef} className={styles.runway}>
        <div className={styles.viewport}>
          <motion.div
            id="work-rail"
            ref={trackRef}
            onFocus={revealFocusedCard}
            style={{ x }}
            className={`${styles.track} gap-4 sm:gap-6 px-5 sm:px-8`}
          >
            {clientProjects.map((p, i) => (
              <motion.article
                key={p.title}
                id={projectAnchor(p)}
                whileHover={reduce || coarse ? undefined : { y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={`${styles.card} group relative flex shrink-0 flex-col overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] bg-[#f2efe7] text-[#131313] shadow-[0_16px_44px_rgba(0,0,0,0.5)] lg:shadow-[0_30px_80px_rgba(0,0,0,0.5)] ring-1 ring-white/10`}
                data-hover
              >
                <div className={`${styles.cover} relative shrink-0 overflow-hidden`}>
                  <motion.div style={{ x: artX }} aria-hidden="true" className={`${styles.art} absolute -inset-x-[4%] inset-y-0`}>
                    <ProjectArt index={i} tall decor={false} />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
                  <div className="relative flex h-full flex-col justify-between p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white bg-black/45 backdrop-blur px-3 py-1.5 rounded-full border border-white/20 min-w-0 truncate">
                        {new URL(p.link).hostname.replace(/^www\./, "")}
                      </span>
                      <span className="font-display text-5xl sm:text-6xl font-bold leading-[0.85] text-white/25 shrink-0">0{i + 1}</span>
                    </div>
                    <div className="text-white">
                      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/85">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 motion-safe:animate-pulse" /> {p.institutional ? "Campus project" : "Client project"}
                      </div>
                      <h3 className="font-display mt-1 text-[1.7rem] sm:text-3xl lg:text-4xl font-bold tracking-tight leading-[1.02] text-balance">
                        {p.title}
                      </h3>
                      <p className="font-serif-accent mt-0.5 text-base sm:text-lg leading-snug opacity-95">{p.subtitle}</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between gap-3 p-5 sm:p-6">
                  <div>
                    <p className="text-[13px] sm:text-sm leading-relaxed text-black/70">{p.description}</p>
                    <ul aria-label="Tech stack" className="mt-3 flex flex-wrap gap-1.5">
                      {p.tags.map((tag) => (
                        <li key={tag} className="rounded-full bg-black/[0.05] border border-black/10 px-2.5 py-1 text-[11px] font-medium text-black/70">{tag}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <a href={p.link} target="_blank" rel="noreferrer" aria-label={`Visit site for ${p.title}`}
                      className="group/btn inline-flex w-fit items-center gap-2.5 rounded-full bg-[#131313] py-1.5 pl-1.5 pr-4 text-[13px] sm:pr-5 sm:text-sm font-bold text-[#ece8de] transition hover:bg-[#b33805] hover:text-white">
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-[#ece8de] text-black transition group-hover/btn:rotate-45">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                      Visit site
                    </a>
                    {p.caseStudy && (
                      <Link href={p.caseStudy} aria-label={`Read the ${p.title} case study`}
                        className="inline-flex min-h-11 items-center gap-1 text-[13px] font-semibold underline underline-offset-4 hover:text-[#a02b00]">
                        Case study <ArrowRight size={16} />
                      </Link>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}

            {/* end CTA card */}
            <a
              href="#contact"
              className={`${styles.cta} group flex w-[70vw] sm:w-[44vw] lg:w-[26vw] shrink-0 flex-col justify-between overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] border border-[#ff4d00]/40 bg-gradient-to-br from-[#ff4d00] to-[#6c5bff] p-6 sm:p-8 text-white`}
              data-hover
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] opacity-80">Next up</p>
              <div>
                <p className="font-display text-3xl sm:text-4xl font-bold leading-tight tracking-tight">
                  Your project could be here.
                </p>
                <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 sm:px-6 py-3 text-sm font-bold text-black transition group-hover:gap-3">
                  Start a project <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
