const platformStartingPrice = 3500;
export const platformStartingPriceLabel = `US$${platformStartingPrice.toLocaleString("en-US")}`;

export const pricingTiers = [
  { name: "Landing page", price: 800, monthly: false, scope: ["Next.js and Tailwind", "SEO, social previews and sitemap", "Contact or booking form", "1–2 weeks and 2 revision rounds"] },
  { name: "Full-stack platform", price: platformStartingPrice, monthly: false, scope: ["Next.js and PostgreSQL", "Authentication, role-based access and admin panel", "APIs and VPS deployment with Nginx and SSL", "Analytics and hardening", "4–8 weeks"] },
  { name: "Web3 build", price: 4500, monthly: false, scope: ["Solidity on Base, BNB Chain or Polygon", "Wallets, swaps and oracles", "AI agent integration", "Audit-ready code", "4–8 weeks"] },
  { name: "Mobile app", price: 3000, monthly: false, scope: ["React Native and Expo for iOS and Android", "Play Store release", "Over-the-air updates", "3–6 weeks"] },
  { name: "Monthly retainer", price: 1500, monthly: true, scope: ["About 40 hours per month", "Priority replies within 24 hours", "Roadmap and maintenance", "Pause anytime"] },
];

export function formatPrice(tier: (typeof pricingTiers)[number]) {
  const amount = `$${tier.price.toLocaleString("en-US")}`;
  return tier.monthly ? `${amount}/mo` : `from ${amount}`;
}

export function priceSpecification(tier: (typeof pricingTiers)[number]) {
  return tier.monthly
    ? { "@type": "UnitPriceSpecification", price: tier.price, priceCurrency: "USD", unitText: "month" }
    : { "@type": "PriceSpecification", minPrice: tier.price, priceCurrency: "USD" };
}
