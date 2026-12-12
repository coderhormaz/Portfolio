"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { ArrowUpRight, Asterisk } from "lucide-react";
import { education, profile } from "@/data/portfolio";
import { aiSkoolStudy, chainAgentStudy, parsiCalendarStudy, techShalaStudy } from "@/data/case-studies";
import { Reveal, SectionHead } from "./ui";

const services = [
  { title: "Learning platforms", detail: "Course catalogues, lesson publishing and student access", href: aiSkoolStudy.path },
  { title: "Dashboards and admin tools", detail: "Event registration, attendance and staff permissions", href: techShalaStudy.path },
  { title: "Database migrations", detail: "Moving an app from Supabase to self-hosted PostgreSQL", href: `${aiSkoolStudy.path}#migration-checklist` },
  { title: "Mobile apps", detail: "React Native and Expo apps with reminders and home-screen widgets", href: parsiCalendarStudy.path },
  { title: "Web3 prototypes", detail: "Provider discovery with ENS and per-request payments with x402", href: chainAgentStudy.path },
];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yCard = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section ref={ref} id="about" className="relative bg-[#0e0e11] text-[#ece8de] py-16 sm:py-24 lg:py-36 overflow-hidden">
      <div className="blueprint pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative mx-auto w-full max-w-[1440px] min-w-0 px-5 sm:px-6 lg:px-8">
        <SectionHead
          index="01"
          eyebrow="About my work"
          lines={[
            <>From the first screen</>,
            <>to the <span className="font-serif-accent font-normal text-[#ff4d00]">database.</span></>,
          ]}
        />

        <div className="mt-8 sm:mt-12 grid min-w-0 gap-8 sm:gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          {/* left: story + services */}
          <div className="min-w-0">
            <Reveal>
              <p className="max-w-2xl text-[15px] sm:text-base lg:text-xl leading-relaxed text-white/60">
                A student wants to get to the next lesson. The person running the course needs
                to know who can open it and how to change it. I design both sides of that
                experience, write the APIs and run the server.
              </p>
            </Reveal>

            <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {services.map((s, i) => (
                <motion.a
                  key={s.href}
                  href={s.href}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.05 }}
                  className="group grid grid-cols-[36px_1fr_auto] sm:grid-cols-[48px_1fr_auto] items-start sm:items-center gap-3 sm:gap-4 py-4 sm:py-5 transition hover:bg-white/[0.04] px-2 -mx-2 rounded-xl"
                  data-hover
                >
                  <span className="font-mono text-xs text-[#ff4d00] pt-1 sm:pt-0">0{i + 1}</span>
                  <div className="min-w-0">
                    <h3 className="font-display text-base sm:text-lg lg:text-xl font-bold tracking-tight text-balance">{s.title}</h3>
                    <p className="mt-0.5 text-[13px] sm:text-sm text-white/65">{s.detail}</p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 transition group-hover:rotate-45 text-[#ff4d00]" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* right: new profile card */}
          <motion.div style={{ y: yCard }} className="relative min-w-0">
            <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#141417] text-[#ece8de] shadow-2xl lg:sticky lg:top-28">
              {/* art band */}
              <div className="relative overflow-hidden bg-gradient-to-br from-[#1c1c22] via-[#101013] to-[#2a1410] p-5 sm:p-6">
                <div className="dotgrid absolute inset-0 opacity-30" />
                <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#ff4d00]/25 blur-[70px]" />
                <div className="relative flex items-center justify-between gap-3">
                  <Image
                    src={profile.logo}
                    alt="Hormaz Daruwala logo"
                    width={72}
                    height={72}
                    className="h-14 w-14 sm:h-[72px] sm:w-[72px] rounded-2xl"
                  />
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-300/30 bg-emerald-400/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-emerald-300">
                    <Asterisk className="h-3.5 w-3.5" /> Open to work
                  </span>
                </div>
                <p className="font-display relative mt-5 text-2xl font-bold leading-tight text-balance sm:text-[1.7rem]">
                  <a href="/about" className="hover:text-accent-soft">Hormaz Daruwala ↗</a>
                </p>
              </div>
              <p className="border-y border-white/10 px-5 py-4 leading-relaxed text-white/70 sm:px-6">
                I work remotely from Mumbai, where I’m studying information technology.
                You can find my code on <a className="underline" rel="me" href={profile.github}>GitHub as coderhormaz</a>.
              </p>
              {/* education */}
              <div className="space-y-3 p-5 sm:p-6">
                {education.map((e) => (
                  <div key={e.degree} className="flex min-w-0 items-baseline justify-between gap-3 text-sm">
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{e.degree}</p>
                      <p className="truncate text-white/50">{e.school}</p>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] text-white/60">{e.period}</span>
                  </div>
                ))}
                <a
                  href={`mailto:${profile.email}`}
                  className="flex min-w-0 items-center justify-between gap-3 rounded-2xl bg-[#ece8de] px-5 py-4 text-sm font-bold text-black transition hover:bg-[#ff4d00] hover:text-white sm:text-base"
                >
                  <span className="truncate">{profile.email}</span>
                  <ArrowUpRight className="h-5 w-5 shrink-0" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
