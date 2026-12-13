"use client";

import { ArrowDown, ArrowUpRight, Check, Copy, FileText } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/portfolio";
import { aiSkoolStudy, caseStudies } from "@/data/case-studies";
import HeroVisual from "./HeroVisual";
import { trackContact } from "./ContactTracking";
import styles from "./Hero.module.css";

export default function Hero() {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyAttempt = useRef(0);

  useEffect(() => {
    return () => {
      copyAttempt.current += 1;
      if (copyTimer.current) clearTimeout(copyTimer.current);
    };
  }, []);

  async function copyEmail() {
    const attempt = ++copyAttempt.current;
    let result: "copied" | "failed";
    try {
      await navigator.clipboard.writeText(profile.email);
      result = "copied";
    } catch {
      result = "failed";
    }

    if (attempt !== copyAttempt.current) return;
    if (copyTimer.current) clearTimeout(copyTimer.current);
    setCopyStatus(result);
    if (result === "copied") {
      trackContact("copy_email");
      copyTimer.current = setTimeout(() => setCopyStatus("idle"), 2000);
    }
  }

  return (
    <section aria-labelledby="hero-title" className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.body}>
          <div className={styles.intro}>
            <p className={styles.identity}>
              <span>Full-stack developer</span>
              <span className={styles.identityRule} aria-hidden="true" />
              <span>{profile.location}</span>
            </p>

            <h1 id="hero-title" className={styles.title}>
              <span>Hormaz</span>{" "}
              <em>Daruwala.</em>
            </h1>

            <p className={styles.description}>
              I build learning platforms and booking systems with Next.js and PostgreSQL.
              For <a href={aiSkoolStudy.path}>AI Skool</a>, I migrated the database, redesigned
              the course catalogue and built the tools staff use to publish lessons.
            </p>

            <div className={styles.actions}>
              <a href="#contact" className={styles.primaryAction}>
                Discuss a project <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a href="#work" className={styles.secondaryAction}>
                See my work <ArrowDown size={16} aria-hidden="true" />
              </a>
            </div>
            <div className={styles.links}>
              <a href="/pricing">Pricing <ArrowUpRight size={15} aria-hidden="true" /></a>
              <a href={profile.resume} download={profile.resumeLabel}>
                <FileText size={15} aria-hidden="true" /> Résumé
              </a>
              <a href={profile.github} target="_blank" rel="me noreferrer">
                GitHub <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <button type="button" onClick={copyEmail} title={profile.email}>
                {copyStatus === "copied" ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                <span>{copyStatus === "copied" ? "Copied!" : "Copy email"}</span>
              </button>
            </div>
            <span role="status" className="sr-only">
              {copyStatus === "copied" && "Email address copied."}
              {copyStatus === "failed" && "Could not copy the email address. Use the email link below."}
            </span>
            {copyStatus === "failed" && (
              <a className={styles.emailFallback} href={`mailto:${profile.email}`}>{profile.email}</a>
            )}
          </div>
          <HeroVisual />
        </div>

        <div className={styles.footer}>
          <div className={styles.meta}>
            <span className={styles.availability}>Available for freelance work</span>
            <a href="/about">About me <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
          <nav className={styles.studies} aria-label="Project case studies">
            {caseStudies.map(({ path, name, specialty }) => (
              <a key={path} href={path}>
                <span>{specialty}</span>
                <strong>{name} <ArrowUpRight size={16} aria-hidden="true" /></strong>
              </a>
            ))}
            <a href="/case-studies">
              <span>Full collection</span>
              <strong>All studies <ArrowUpRight size={16} aria-hidden="true" /></strong>
            </a>
          </nav>
        </div>
      </div>
    </section>
  );
}
