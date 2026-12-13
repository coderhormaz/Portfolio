"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { clientProjects, projectAnchor } from "@/data/portfolio";
import { SectionHead } from "./ui";
import styles from "./Work.module.css";

const count = clientProjects.length;
const number = (n: number) => String(n).padStart(2, "0");

export default function Work() {
  const runway = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const area = runway.current!;
    const box = panel.current!;
    const strip = rail.current!;
    const indicator = progress.current!;
    const media = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    let travel = 0;
    let distance = 0;
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!area.isConnected) return;
      // The sticky panel's displacement is the distance travelled inside its parent.
      const fraction = Math.max(0, Math.min(1,
        travel ? box.offsetTop / travel : strip.scrollLeft / (distance || 1),
      ));
      if (travel) strip.scrollLeft = fraction * distance;
      indicator.style.transform = `scaleX(${(1 + fraction * (count - 1)) / count})`;
      setActive(Math.round(fraction * (count - 1)));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const measure = () => {
      distance = Math.max(0, strip.scrollWidth - strip.clientWidth);
      const height = box.offsetHeight;
      const fits = height + 100 <= window.innerHeight;
      travel = media.matches && fits ? Math.round(distance * 0.84) : 0;
      area.style.height = travel ? `${height + travel}px` : "";
      box.style.top = travel ? `${Math.max(78, (window.innerHeight - height) / 2 + 26)}px` : "";
      area.toggleAttribute("data-pinned", !!travel);
      setPinned(!!travel);
      schedule();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    observer.observe(strip.firstElementChild!);
    measure();
    media.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    strip.addEventListener("scroll", schedule, { passive: true });
    return () => {
      observer.disconnect();
      media.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", schedule);
      strip.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  function moveTo(index: number, instant = false) {
    const strip = rail.current!;
    const area = runway.current!;
    const box = panel.current!;
    const behavior = instant || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    const fraction = Math.max(0, Math.min(1, index / (count - 1)));
    if (pinned) {
      const start = area.getBoundingClientRect().top + window.scrollY - parseFloat(box.style.top);
      window.scrollTo({ top: start + fraction * (area.offsetHeight - box.offsetHeight), behavior });
    } else {
      strip.scrollTo({ left: fraction * (strip.scrollWidth - strip.clientWidth), behavior });
    }
  }

  return (
    <section id="work" className="relative overflow-x-clip bg-[#0e0e12] pt-16 pb-12 text-bone sm:pt-24 lg:pt-32">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-6 lg:px-8">
        <SectionHead
          index="03"
          eyebrow="Client and institutional work"
          lines={[<Fragment key="work">Selected <span className="font-serif-accent text-[#ff8049]">web projects.</span></Fragment>]}
          description="From course catalogues and student dashboards to product enquiries and clinic bookings."
        />
      </div>
      <div className="relative" ref={runway}>
        <div ref={panel} className={styles.panel}>
          <div className="mx-auto flex w-full max-w-[1440px] items-center gap-3 px-5 pt-5 sm:gap-5 sm:px-6 lg:px-8">
            <span className="hidden font-mono text-[11px] uppercase tracking-widest text-[#ff9767] sm:inline">
              {pinned ? "Keep scrolling →" : "Browse projects →"}
            </span>
            <div className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/15">
              <div ref={progress} className="h-full origin-left bg-accent" style={{ transform: `scaleX(${1 / count})` }} />
            </div>
            <span className="font-mono text-xs tracking-widest tabular-nums">
              {number(active + 1)} <span className="text-bone/60">/ {number(count)}</span>
            </span>
            <div className="flex gap-2">
              {[-1, 1].map((dir) => (
                <button key={dir} type="button" aria-label={dir < 0 ? "Previous work" : "Next work"} aria-controls="work-rail"
                  onClick={() => moveTo(active + dir)} disabled={dir < 0 ? active === 0 : active === count - 1}
                  className="grid size-11 place-items-center rounded-full border border-white/25 hover:border-accent-soft hover:text-accent-soft disabled:opacity-35">
                  {dir < 0 ? <ArrowLeft size={19} /> : <ArrowRight size={19} />}
                </button>
              ))}
            </div>
          </div>
          <div id="work-rail" ref={rail} className={styles.rail} role="region" aria-label="Selected web projects"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                e.preventDefault();
                moveTo(active + (e.key === "ArrowRight" ? 1 : -1));
              }
            }}>
            {clientProjects.map((p, i) => (
              <article key={p.title} id={projectAnchor(p)} className={styles.card}
                onFocus={(e) => {
                  // Native focus may have scrolled the rail before the pinned panel catches up.
                  if (e.target.matches(":focus-visible")) moveTo(i, true);
                }}>
                <div className={styles.media}>
                  <Image src={p.image} alt={`${p.title} ${p.institutional || p.image.includes("cover") ? "project cover" : "homepage"}`} fill
                    sizes="(max-width: 639px) 86vw, (max-width: 1023px) 62vw, 540px" className="object-cover" />
                </div>
                <div className="flex grow flex-col px-5 pt-4 pb-5 sm:px-6 sm:pb-6">
                  <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.13em] text-black/65">
                    <span>{p.subtitle}</span><span>{number(i + 1)}</span>
                  </div>
                  <h3 className="mt-1 font-display text-[clamp(1.5rem,2.4vw,2.125rem)] font-bold leading-tight tracking-tight">{p.title}</h3>
                  <p className="mt-2 grow text-sm leading-relaxed text-black/75">{p.description}</p>
                  <ul aria-label="Tech stack" className="my-3 flex flex-wrap gap-1.5">
                    {p.tags.map((tag) => <li key={tag} className="rounded-full border border-black/15 px-2.5 py-1 text-[11px] font-medium">{tag}</li>)}
                  </ul>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] font-semibold">
                    <a href={p.link} target="_blank" rel="noreferrer" aria-label={`Visit site for ${p.title}`}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink py-1.5 pr-4 pl-1.5 text-bone hover:bg-accent hover:text-ink">
                      <span className="grid size-8 place-items-center rounded-full bg-bone text-ink"><ArrowUpRight size={17} /></span>
                      Visit site
                    </a>
                    {p.caseStudy && (
                      <Link href={p.caseStudy} aria-label={`Read the ${p.title} case study`}
                        className="inline-flex min-h-11 items-center gap-1 underline underline-offset-4 hover:text-[#a02b00]">
                        Case study <ArrowRight size={16} />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        <Link href="/case-studies" className="inline-flex min-h-11 items-center gap-2 font-semibold hover:text-accent-soft">
          All case studies <ArrowRight size={18} className="text-accent-soft" />
        </Link>
        <a href="#contact" className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4 hover:text-accent-soft">Discuss your project</a>
      </div>
    </section>
  );
}
