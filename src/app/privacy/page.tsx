import { pageMetadata, SITE_HOST } from "@/lib/site";

export const metadata = pageMetadata(
  "/privacy",
  "Privacy | Hormaz Daruwala",
  "How this portfolio handles contact inquiries, cookies and analytics, and how to request access, correction or deletion of your information.",
);

export default function PrivacyPage() {
  return (
    <section className="mx-auto w-full max-w-3xl px-5 py-28 sm:px-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#ff4d00]">Privacy · Hormaz Daruwala</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Privacy policy</h1>
      <p className="mt-4 leading-relaxed text-white/60">
        This portfolio at {SITE_HOST} collects the minimum
        data needed to operate: contact inquiries you submit (name, email,
        message) are used solely to respond to your project or hiring
        inquiry and are never sold or shared with third parties except the
        form-delivery provider, Web3Forms, that forwards your message to the site
        owner. Server logs (IP, user agent, requested path) may be
        retained briefly by the hosting provider for security and abuse
        prevention. Analytics uses Google Analytics 4 (a single site-wide
        gtag.js tag): it sets first-party cookies to measure aggregated
        page views, session duration, device type and approximate region.
        I also count email and phone link clicks, email copies and successful
        form submissions. These events include the contact method only.
        No advertising identifiers are used and data is not sold. You can
        opt out with the Google Analytics opt-out add-on, your browser&apos;s
        Do-Not-Track or cookie controls, or any content blocker.
      </p>
      <p className="mt-4 leading-relaxed text-white/60">
        The public API is read-only and requires no account; authenticated
        agent endpoints accept only the credentials described in /auth.md
        and demo tokens expire within one hour. You may request access,
        correction, or deletion of your inquiry data at any time by
        emailing hormazdaruwala86@gmail.com from the address you used, and
        deletion will be confirmed within 7 days. This policy may be
        updated as features change.
      </p>
    </section>
  );
}
