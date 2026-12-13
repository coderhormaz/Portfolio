import Link from "next/link";
import { ArrowDownRight } from "lucide-react";
import { Questions } from "@/components/Faq";
import { allFaqs, faqGroups, faqIndex } from "@/data/profile-content";
import { pageMetadata, PERSON_ID, SITE_URL, WEBSITE_ID } from "@/lib/site";
import { breadcrumbs, personSchema, websiteSchema } from "@/lib/structured-data";

const { path, title, description, intro } = faqIndex;
export const metadata = pageMetadata(path, title, description);
const url = SITE_URL + path;
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteSchema, personSchema, breadcrumbs("FAQ", url),
    {
      "@type": "FAQPage",
      "@id": url + "#page",
      name: title, url, description, inLanguage: "en",
      author: { "@id": PERSON_ID },
      isPartOf: { "@id": WEBSITE_ID },
      breadcrumb: { "@id": url + "#breadcrumb" },
      mainEntity: allFaqs.map(({ id, question, answer }) => ({
        "@type": "Question",
        "@id": url + "#" + id,
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer, author: { "@id": PERSON_ID } },
      })),
    },
  ],
};

export default function FaqPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 pt-28 pb-20 sm:px-8 lg:pt-36">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <nav aria-label="Breadcrumb" className="flex gap-2 text-sm text-bone/70">
        <Link href="/" className="underline underline-offset-4 hover:text-white">Home</Link>
        <span aria-hidden="true">/</span><span aria-current="page">FAQ</span>
      </nav>
      <header className="mt-6 grid items-center gap-6 border-b border-white/15 pb-10 lg:grid-cols-2">
        <h1 className="font-display text-[clamp(3rem,7vw,5.4rem)] font-bold leading-none tracking-[-0.055em]">
          Frequently asked <span className="font-serif-accent text-[#ff8049]">questions.</span>
        </h1>
        <p className="max-w-prose leading-relaxed text-bone/80">{intro}</p>
      </header>
      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[17rem_1fr] lg:gap-16">
        <nav aria-label="FAQ topics" className="grid gap-y-1 sm:grid-cols-2 lg:sticky lg:top-28 lg:grid-cols-1">
          {faqGroups.map((group) => (
            <a key={group.id} href={`#${group.id}`} className="inline-flex min-h-11 items-center gap-3 font-medium hover:text-accent-soft">
              <ArrowDownRight size={16} aria-hidden="true" className="text-accent-soft" /> {group.name}
            </a>
          ))}
        </nav>
        <div className="space-y-14">
          {faqGroups.map((group) => (
            <section key={group.id} id={group.id}>
              <h2 className="mb-5 font-display text-3xl font-bold tracking-tight sm:text-4xl">{group.name}</h2>
              <Questions items={group.questions} />
            </section>
          ))}
        </div>
      </div>
      <nav aria-label="Next steps" className="mt-12 flex flex-wrap items-center gap-6">
        <Link href="/contact" className="rounded-full bg-bone px-5 py-3 font-bold text-ink hover:bg-accent-soft">Contact Hormaz</Link>
        <Link href="/projects" className="underline underline-offset-4">All projects</Link>
        <Link href="/case-studies" className="underline underline-offset-4">Case studies</Link>
        <a href="#top" className="ml-auto underline underline-offset-4">Back to top ↑</a>
      </nav>
    </div>
  );
}
