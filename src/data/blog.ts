// Published stories only. Unpublished drafts and artwork never enter the repository.
import articles from "./blog-posts.json";

export const blogIndex = {
  name: "Blog",
  path: "/blog",
  title: "Blog | AI and software projects by Hormaz Daruwala",
  description: "Notes from my projects in Mumbai. I write about AI, web development and the decisions behind the software I build.",
} as const;

type Article = {
  slug: string;
  published: string;
  headline: string;
  description: string;
  category: string;
  coverAlt: string;
  question: string;
  intro: string[];
  sections: {
    heading: string;
    paragraphs: string[];
    links?: { label: string; href: string }[];
    image?: { src: string; alt: string; width: number; height: number };
  }[];
  checklist: { heading: string; intro: string; items: { label: string; detail: string }[] };
  closing: string;
  reply?: string;
};

export const posts = articles.map((article: Article) => ({
  ...article,
  path: `/blog/${article.slug}` as const,
  cover: { src: `/blog/${article.slug}.png`, width: 1200, height: 630, alt: article.coverAlt },
})).sort((a, b) => Date.parse(b.published) - Date.parse(a.published));

export type Post = (typeof posts)[number];

export function publicationDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata",
  });
}
